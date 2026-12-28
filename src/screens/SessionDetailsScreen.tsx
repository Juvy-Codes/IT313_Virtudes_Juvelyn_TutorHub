import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BookingActions from '@/components/BookingActions';
import PrimaryButton from '@/components/PrimaryButton';
import StatusView from '@/components/StatusView';
import { useTheme } from '@/context/ThemeContext';
import { useBookingActions } from '@/hooks/useBookingActions';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { timeRange } from '@/utils/schedule';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export default function SessionDetailsScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const sessions = useSessions();
  const bookings = useBookings();
  const session = sessions.data?.find((s) => s.id === route.params.sessionId);
  const booking = bookings.data?.find((b) => b.session_id === route.params.sessionId);
  const actions = useBookingActions(booking, session);

  useLayoutEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  if (sessions.isPending) return <StatusView loading message="Loading..." />;
  if (!session) return <StatusView message="Session not found." onRetry={() => sessions.refetch()} />;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{session.subject}</Text>
      <Text style={{ color: colors.muted }}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={{ color: colors.text }}>{session.description}</Text>
      <View style={[styles.box, { backgroundColor: colors.card }]}>
        <Text style={{ color: colors.text }}>Tutor: {session.tutor}</Text>
        <Text style={{ color: colors.text }}>When: {timeRange(session)}</Text>
        <Text style={{ color: colors.text }}>Where: {session.room}</Text>
      </View>
      {booking && (
        <>
          <Text style={{ color: colors.text, fontWeight: '700' }}>
            You booked this session.{booking.checked_in ? ' Checked in ✓' : ''}
          </Text>
          <BookingActions checkedIn={booking.checked_in} {...actions} />
        </>
      )}
      <PrimaryButton
        title="Book this session"
        variant={booking ? 'outline' : 'solid'}
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 10, paddingBottom: 48 },
  banner: { height: 90, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#FFFFFF', fontSize: 36, fontWeight: '800' },
  title: { fontSize: 22, fontWeight: '800' },
  box: { padding: 14, borderRadius: 10, gap: 6 },
});
