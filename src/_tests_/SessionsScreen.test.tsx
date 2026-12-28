import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen } from '@testing-library/react-native';
import SessionsScreen from '@/screens/SessionsScreen';
import { getSessions } from '@/services/sessionsApi';

jest.mock('@/services/sessionsApi', () => ({ getSessions: jest.fn() }));
jest.mock('@/services/bookingsApi', () => ({ getBookings: jest.fn().mockResolvedValue([]) }));
jest.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } }, loading: false }),
}));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
}));

test('shows the data, then an error', async () => {
  const mocked = jest.mocked(getSessions);
  mocked.mockResolvedValueOnce([
    {
      id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
      description: 'Linked lists', day: 'Mon', start_time: '15:00', end_time: '16:30',
      room: 'Lab 2', lat: 0, lng: 0, seats: 5, color: '#2563EB',
    },
  ]);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });

  await render(
    <QueryClientProvider client={client}>
      <SessionsScreen />
    </QueryClientProvider>,
  );
  expect(await screen.findByText('Data Structures')).toBeTruthy();

  mocked.mockRejectedValueOnce(new Error('offline'));
  await act(() => client.refetchQueries({ queryKey: ['sessions'] }));

  expect(await screen.findByText('Could not load sessions.')).toBeTruthy();
});
