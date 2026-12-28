import { useState } from 'react';
import { Alert, Image, Linking, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import PrimaryButton from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useSignOut } from '@/hooks/useAuthActions';
import { useBookings } from '@/hooks/useBookings';
import { PermissionResult, pickFromLibrary, takePhoto } from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';
import { friendlyError } from '@/utils/friendlyError';

export default function ProfileScreen() {
  const { colors, isDark, toggle } = useTheme();
  const { session } = useAuth();
  const bookings = useBookings();
  const logout = useSignOut();
  const userId = session?.user.id ?? '';
  const uri = useProfileStore((s) => s.photos[userId]);
  const setPhoto = useProfileStore((s) => s.setPhoto);
  const [camera, setCamera] = useState<PermissionResult | null>(null);

  const choose = async () => {
    try {
      const next = await pickFromLibrary();
      if (next) setPhoto(userId, next);
    } catch (e) {
      Alert.alert('Photo', friendlyError(e));
    }
  };

  const shoot = async () => {
    try {
      const result = await takePhoto();
      setCamera(result.permission);
      if (result.uri) setPhoto(userId, result.uri);
    } catch (e) {
      Alert.alert('Camera', friendlyError(e));
    }
  };

  const checkedIn = (bookings.data ?? []).filter((b) => b.checked_in).length;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      {uri ? (
        <Image source={{ uri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={{ color: colors.muted }}>No photo</Text>
        </View>
      )}
      <Text style={[styles.email, { color: colors.text }]}>{session?.user.email}</Text>
      <Text style={{ color: colors.muted, textAlign: 'center' }}>
        {bookings.data?.length ?? 0} bookings · {checkedIn} checked in
      </Text>
      <PrimaryButton title="Choose photo" onPress={choose} />
      <PrimaryButton title="Take photo" variant="outline" onPress={shoot} />
      {camera === 'denied' && (
        <Text style={{ color: colors.danger }}>Camera permission denied. Tap Take photo to try again.</Text>
      )}
      {camera === 'blocked' && (
        <>
          <Text style={{ color: colors.danger }}>Camera permission is blocked.</Text>
          <PrimaryButton title="Open Settings" variant="outline" onPress={() => Linking.openSettings()} />
        </>
      )}
      <View style={styles.row}>
        <Text style={{ color: colors.text }}>Dark mode</Text>
        <Switch value={isDark} onValueChange={toggle} />
      </View>
      <PrimaryButton
        title="Log out"
        variant="danger"
        loading={logout.isPending}
        onPress={() => logout.mutate(undefined, { onError: (e) => Alert.alert('Log out', friendlyError(e)) })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 12 },
  photo: { width: 130, height: 130, borderRadius: 65, alignSelf: 'center' },
  noPhoto: { borderWidth: 3, borderColor: '#FDB913', alignItems: 'center', justifyContent: 'center' },
  email: { textAlign: 'center', fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
