import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Alert, Linking } from 'react-native';
import { cancelBooking, markCheckedIn } from '@/services/bookingsApi';
import { cancelReminder, isReminderPending, readPosition, scheduleReminder } from '@/services/device';
import { useReminderStore } from '@/store/useReminderStore';
import type { Booking, TutorSession } from '@/types/tutoring';
import { CHECK_IN_RADIUS_M, distanceM } from '@/utils/distance';
import { friendlyError } from '@/utils/friendlyError';

function askForSettings(what: string, blocked: boolean) {
  if (!blocked) {
    Alert.alert('Permission needed', `Allow ${what} to use this feature.`);
    return;
  }
  Alert.alert('Permission blocked', `Allow ${what} in Settings.`, [
    { text: 'Not now', style: 'cancel' },
    { text: 'Open Settings', onPress: () => Linking.openSettings() },
  ]);
}

// Check in, remind and cancel for one booking.
export function useBookingActions(booking: Booking | undefined, session: TutorSession | undefined) {
  const client = useQueryClient();
  const [message, setMessage] = useState('');
  const reminderId = useReminderStore((s) => (booking ? s.ids[booking.id] : undefined));
  const saveReminder = useReminderStore((s) => s.save);
  const removeReminder = useReminderStore((s) => s.remove);
  const refresh = () => client.invalidateQueries({ queryKey: ['bookings'] });

  // Forget the reminder after it has already rung.
  useEffect(() => {
    if (!booking || !reminderId) return;
    const timer = setInterval(async () => {
      if (!(await isReminderPending(reminderId))) {
        removeReminder(booking.id);
        setMessage('');
      }
    }, 2000);
    return () => clearInterval(timer);
  }, [booking, reminderId, removeReminder]);

  const checkIn = useMutation({
    mutationFn: async () => {
      if (!booking || !session) return;
      setMessage('');
      const { permission, coords } = await readPosition();
      if (!coords) {
        askForSettings('location', permission === 'blocked');
        return;
      }
      const metres = distanceM(coords.latitude, coords.longitude, session.lat, session.lng);
      if (metres > CHECK_IN_RADIUS_M) {
        setMessage(`You are ${Math.round(metres)} m away. Move closer to check in.`);
        return;
      }
      await markCheckedIn(booking.id);
      await refresh();
    },
    onError: (e) => setMessage(friendlyError(e)),
  });

  const toggleReminder = async () => {
    if (!booking || !session) return;
    try {
      if (reminderId) {
        await cancelReminder(reminderId);
        removeReminder(booking.id);
        setMessage('Reminder cancelled.');
        return;
      }
      const { permission, id } = await scheduleReminder(session);
      if (!id) {
        askForSettings('notifications', permission === 'blocked');
        return;
      }
      saveReminder(booking.id, id);
      setMessage('Reminder set. It will ring in 10 seconds.');
    } catch (e) {
      setMessage(friendlyError(e));
    }
  };

  const cancel = useMutation({
    mutationFn: async (id: number) => {
      if (reminderId) {
        await cancelReminder(reminderId);
        removeReminder(id);
      }
      await cancelBooking(id);
    },
    onSuccess: refresh,
    onError: (e) => setMessage(friendlyError(e)),
  });

  const confirmCancel = () => {
    if (!booking) return;
    Alert.alert('Cancel booking?', 'This removes your booking.', [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => cancel.mutate(booking.id) },
    ]);
  };

  return {
    message,
    hasReminder: !!reminderId,
    checkingIn: checkIn.isPending,
    cancelling: cancel.isPending,
    checkIn: () => checkIn.mutate(),
    toggleReminder,
    confirmCancel,
  };
}
