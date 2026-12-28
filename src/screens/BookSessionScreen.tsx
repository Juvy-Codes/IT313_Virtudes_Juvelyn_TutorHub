import { useHeaderHeight } from '@react-navigation/elements';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';
import { useTheme } from '@/context/ThemeContext';
import { useBookings } from '@/hooks/useBookings';
import { useBookSession } from '@/hooks/useBookSession';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { friendlyError } from '@/utils/friendlyError';
import { hasConflict } from '@/utils/hasConflict';
import { timeRange } from '@/utils/schedule';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export default function BookSessionScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const headerHeight = useHeaderHeight();
  const sessions = useSessions();
  const bookings = useBookings();
  const booking = useBookSession();
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const session = sessions.data?.find((s) => s.id === route.params.sessionId);
  const bookedSessions = (sessions.data ?? []).filter((s) =>
    (bookings.data ?? []).some((b) => b.session_id === s.id),
  );
  const conflict = session ? hasConflict(session, bookedSessions) : null;

  const idError = /^\d{10}$/.test(studentId) ? '' : 'A student ID has exactly 10 digits.';
  const topicError = topic.trim().length >= 5 ? '' : 'Describe the topic in at least 5 characters.';

  const submit = () => {
    setSubmitted(true);
    if (!session || idError || topicError) return;
    booking.mutate(
      { sessionId: session.id, studentId, topic: topic.trim() },
      {
        onSuccess: () => {
          Alert.alert('Booked', `You booked ${session.subject}.`);
          navigation.goBack();
        },
      },
    );
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={[styles.flex, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.text }]}>{session?.subject}</Text>
        {conflict && (
          <View style={styles.warning}>
            <Text style={styles.warningTitle}>Schedule conflict</Text>
            <Text style={styles.warningText}>
              You already booked {conflict.subject} on {timeRange(conflict)}.
            </Text>
          </View>
        )}
        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          keyboardType="number-pad"
          maxLength={10}
          error={submitted ? idError : ''}
        />
        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          error={submitted ? topicError : ''}
        />
        {booking.isError && <Text style={{ color: colors.danger }}>{friendlyError(booking.error)}</Text>}
        <PrimaryButton
          title={conflict ? 'Book anyway' : 'Confirm booking'}
          onPress={submit}
          loading={booking.isPending}
          disabled={bookings.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 20, gap: 12 },
  title: { fontSize: 20, fontWeight: '800' },
  warning: { backgroundColor: '#FEF3C7', borderColor: '#D97706', borderWidth: 1, borderRadius: 10, padding: 12 },
  warningTitle: { color: '#92400E', fontWeight: '700' },
  warningText: { color: '#92400E' },
});
