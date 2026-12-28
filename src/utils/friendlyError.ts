// Turns technical errors into messages a student can understand.
export function friendlyError(error: unknown): string {
  const text = error instanceof Error ? error.message.toLowerCase() : '';
  if (text.includes('invalid login')) return 'Wrong email or password.';
  if (text.includes('already registered')) return 'That email already has an account.';
  if (text.includes('not confirmed')) return 'Please confirm your email first.';
  if (text.includes('already booked')) return 'You already booked this session.';
  if (text.includes('rate limit')) return 'Too many tries. Please wait a minute.';
  if (text.includes('network') || text.includes('fetch')) return 'Check your internet connection.';
  return 'Something went wrong. Please try again.';
}
