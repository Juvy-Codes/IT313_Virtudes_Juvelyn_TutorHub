import { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { TutorSession } from '@/types/tutoring';
import { timeRange } from '@/utils/schedule';

type Props = {
  session: TutorSession;
  booked: boolean;
  onPress: (sessionId: number) => void;
  conflict?: boolean;
  checkedIn?: boolean;
};

function SessionCard({ session, booked, onPress, conflict, checkedIn }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.card }, pressed && styles.pressed]}
    >
      <View style={[styles.circle, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.text }]}>{session.subject}</Text>
        <Text style={{ color: colors.muted }}>
          {session.category} · {timeRange(session)}
        </Text>
        <Text numberOfLines={2} style={{ color: colors.text }}>
          {session.description}
        </Text>
        <View style={styles.badges}>
          {booked && <Text style={[styles.badge, styles.booked]}>Booked</Text>}
          {checkedIn && <Text style={[styles.badge, styles.checked]}>Checked in</Text>}
          {conflict && <Text style={[styles.badge, styles.conflict]}>Conflict</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 2 },
      default: {},
    }),
  },
  pressed: { opacity: 0.6 },
  circle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  body: { flex: 1, gap: 2 },
  title: { fontSize: 16, fontWeight: '700' },
  badges: { flexDirection: 'row', gap: 6 },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, overflow: 'hidden' },
  booked: { backgroundColor: '#FDB913', color: '#111827' },
  checked: { backgroundColor: '#DCFCE7', color: '#166534' },
  conflict: { backgroundColor: '#FEE2E2', color: '#991B1B' },
});

export default memo(SessionCard);

