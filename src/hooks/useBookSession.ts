import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking } from '@/services/bookingsApi';

export function useBookSession() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => client.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

