import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { TutorSession } from '@/types/tutoring';

export type PermissionResult = 'granted' | 'denied' | 'blocked';

function toResult(p: { granted: boolean; canAskAgain: boolean }): PermissionResult {
  if (p.granted) return 'granted';
  return p.canAskAgain ? 'denied' : 'blocked';
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

// The library picker needs no permission; the camera does.
export async function pickFromLibrary(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync(pickerOptions);
  return result.canceled ? null : result.assets[0].uri;
}

export async function takePhoto(): Promise<{ permission: PermissionResult; uri: string | null }> {
  const permission = toResult(await ImagePicker.requestCameraPermissionsAsync());
  if (permission !== 'granted') return { permission, uri: null };
  const result = await ImagePicker.launchCameraAsync(pickerOptions);
  return { permission, uri: result.canceled ? null : result.assets[0].uri };
}

export async function readPosition(): Promise<{
  permission: PermissionResult;
  coords: { latitude: number; longitude: number } | null;
}> {
  const permission = toResult(await Location.requestForegroundPermissionsAsync());
  if (permission !== 'granted') return { permission, coords: null };
  const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
  return { permission, coords: position.coords };
}

export async function scheduleReminder(
  session: TutorSession,
): Promise<{ permission: PermissionResult; id: string | null }> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Session reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const permission = toResult(await Notifications.requestPermissionsAsync());
  if (permission !== 'granted') return { permission, id: null };
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: `TutorHub: ${session.subject}`,
      body: `Your session is in ${session.room}.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 10, // short delay for testing
      channelId: 'reminders',
    },
  });
  return { permission, id };
}

export async function cancelReminder(id: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(id);
}

export async function isReminderPending(id: string): Promise<boolean> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  return all.some((n) => n.identifier === id);
}
