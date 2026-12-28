// Temporary Stage 1 preview. It is replaced in the final App step.
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import FilterChip from '@/components/FilterChip';
import SessionCard from '@/components/SessionCard';
import { CATEGORIES } from '@/data/categories';
import { SAMPLE_SESSIONS } from '@/data/sessions';
import type { Category } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const list = filterSessions(SAMPLE_SESSIONS, search, category);

  return (
    <View style={styles.screen}>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search subject or tutor" style={styles.input} />
      <View style={styles.chips}>
        {CATEGORIES.map((c) => (
          <FilterChip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
        ))}
      </View>
      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={<Text style={styles.header}>{list.length} sessions</Text>}
        ListEmptyComponent={<Text style={styles.header}>No sessions match your search.</Text>}
        renderItem={({ item }) => <SessionCard session={item} booked={false} onPress={() => {}} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: 50, backgroundColor: '#F3F4F8' },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, margin: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 12 },
  header: { padding: 12 },
});
