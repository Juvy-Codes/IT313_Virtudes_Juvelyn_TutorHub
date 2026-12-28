import type { Day, TutorSession } from '@/types/tutoring';

export const DAYS: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function sortBySchedule(sessions: TutorSession[]): TutorSession[] {
  return [...sessions].sort(
    (a, b) =>
      DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.start_time.localeCompare(b.start_time),
  );
}

export function timeRange(s: TutorSession): string {
  return `${s.day} ${s.start_time}–${s.end_time}`;
}
