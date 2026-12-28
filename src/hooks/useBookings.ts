import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { getBookings } from '@/services/bookingsApi';

// The user id is in the key so one account never sees another account's cached list.
export function useBookings() {
  const { session } = useAuth();
  return useQuery({
    queryKey: ['bookings', session?.user.id],
    queryFn: getBookings,
    staleTime: 30_000,
    enabled: !!session,
  });
}
