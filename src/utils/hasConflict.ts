import type { TutorSession } from '@/types/tutoring';

// Times are 24-hour "HH:MM" text, so normal text comparison keeps the right order.
export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[],
): TutorSession | null {
  const found = bookedSessions.find(
    (other) =>
      other.id !== candidate.id && // a session never conflicts with itself
      other.day === candidate.day &&
      candidate.start_time < other.end_time &&
      candidate.end_time > other.start_time,
  );
  return found ?? null;
}
