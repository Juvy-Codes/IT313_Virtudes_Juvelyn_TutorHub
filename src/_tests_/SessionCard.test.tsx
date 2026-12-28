import { fireEvent, render, screen } from '@testing-library/react-native';
import SessionCard from '@/components/SessionCard';
import type { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Linked lists', day: 'Mon', start_time: '15:00', end_time: '16:30',
  room: 'Lab 2', lat: 0, lng: 0, seats: 5, color: '#2563EB',
};

test('shows the subject and the Booked badge', async () => {
  await render(<SessionCard session={session} booked onPress={() => {}} />);
  expect(screen.getByText('Data Structures')).toBeTruthy();
  expect(screen.getByText('Booked')).toBeTruthy();
});

test('sends the session id when pressed', async () => {
  const onPress = jest.fn();
  await render(<SessionCard session={session} booked={false} onPress={onPress} />);
  await fireEvent.press(screen.getByText('Data Structures'));
  expect(onPress).toHaveBeenCalledWith(1);
  expect(screen.queryByText('Booked')).toBeNull();
});
