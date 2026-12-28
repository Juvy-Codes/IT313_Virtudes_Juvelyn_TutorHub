import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { RefreshControl, SectionList, StyleSheet, Text } from 'react-native';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { useTheme } from '@/context/ThemeContext';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { DAYS } from '@/utils/schedule';

export default function MyBookingsScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const sessions = useSessions();
  const bookings = useBookings();

  // F22: bookings grouped by day, in weekday order.
  const sections = useMemo(
    () =>
      DAYS.map((day) => ({
        title: day,
        data: (sessions.data ?? []).filter(
          (s) => s.day === day && (bookings.data ?? []).some((b) => b.session_id === s.id),
        ),
      })).filter((section) => section.data.length > 0),
    [sessions.data, bookings.data],
  );

  const openSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );
  const refresh = () => {
    sessions.refetch();
    bookings.refetch();
  };

  if (sessions.isPending || bookings.isPending) return <StatusView loading message="Loading bookings..." />;
  if (sessions.isError || bookings.isError) {
    return <StatusView message="Could not load your bookings." onRetry={refresh} />;
  }

  return (
    <SectionList
      style={{ backgroundColor: colors.background }}
      sections={sections}
      keyExtractor={(item) => String(item.id)}
      renderSectionHeader={({ section }) => (
        <Text style={[styles.day, { color: colors.text, backgroundColor: colors.background }]}>{section.title}</Text>
      )}
      renderItem={({ item }) => (
        <SessionCard
          session={item}
          booked
          checkedIn={bookings.data.some((b) => b.session_id === item.id && b.checked_in)}
          onPress={openSession}
        />
      )}
      ListEmptyComponent={<Text style={[styles.empty, { color: colors.text }]}>You have no bookings yet.</Text>}
      refreshControl={<RefreshControl refreshing={bookings.isRefetching} onRefresh={refresh} />}
    />
  );
}

const styles = StyleSheet.create({
  day: { padding: 12, fontWeight: '800' },
  empty: { textAlign: 'center', padding: 24 },
});
