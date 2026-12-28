import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { FlatList, ListRenderItem, RefreshControl, StyleSheet, Text, TextInput, View } from 'react-native';
import FilterChip from '@/components/FilterChip';
import PrimaryButton from '@/components/PrimaryButton';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { useTheme } from '@/context/ThemeContext';
import { CATEGORIES } from '@/data/categories';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import type { TutorSession } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

export default function SessionsScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const sessions = useSessions();
  const bookings = useBookings();
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);

  const list = useMemo(
    () => filterSessions(sessions.data ?? [], search, category),
    [sessions.data, search, category],
  );
  const bookedIds = useMemo(
    () => new Set((bookings.data ?? []).map((b) => b.session_id)),
    [bookings.data],
  );
  const bookedSessions = useMemo(
    () => (sessions.data ?? []).filter((s) => bookedIds.has(s.id)),
    [sessions.data, bookedIds],
  );

  const openSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );
  const renderItem: ListRenderItem<TutorSession> = useCallback(
    ({ item }) => (
      <SessionCard
        session={item}
        booked={bookedIds.has(item.id)}
        conflict={hasConflict(item, bookedSessions) !== null}
        onPress={openSession}
      />
    ),
    [bookedIds, bookedSessions, openSession],
  );

  const refresh = () => {
    sessions.refetch();
    bookings.refetch();
  };

  if (sessions.isPending) return <StatusView loading message="Loading sessions..." />;
  if (sessions.isError) return <StatusView message="Could not load sessions." onRetry={refresh} />;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={styles.filters}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search subject or tutor"
          placeholderTextColor={colors.muted}
          style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.border }]}
        />
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </View>
        <PrimaryButton title="Clear" variant="outline" onPress={clear} />
      </View>
      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={<Text style={[styles.header, { color: colors.muted }]}>{list.length} sessions</Text>}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.text }]}>No sessions match your search.</Text>}
        refreshControl={<RefreshControl refreshing={sessions.isRefetching} onRefresh={refresh} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filters: { padding: 12, gap: 8 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  header: { paddingHorizontal: 12, paddingBottom: 8 },
  empty: { textAlign: 'center', padding: 24 },
});
