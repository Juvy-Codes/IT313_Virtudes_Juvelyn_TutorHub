import { useMutation, useQueryClient } from '@tanstack/react-query';
import { signIn, signOut, signUp } from '@/services/authApi';

type Credentials = { email: string; password: string };

export function useSignIn() {
  return useMutation({ mutationFn: (c: Credentials) => signIn(c.email, c.password) });
}

export function useSignUp() {
  return useMutation({ mutationFn: (c: Credentials) => signUp(c.email, c.password) });
}

export function useSignOut() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: signOut,
    onSuccess: () => client.removeQueries({ queryKey: ['bookings'] }),
  });
}
