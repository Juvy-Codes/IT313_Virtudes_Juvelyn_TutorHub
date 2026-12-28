import type { Day, TutorSession } from '@/types/tutoring';
import { hasConflict } from '@/utils/hasConflict';

const make = (id: number, day: Day, start_time: string, end_time: string): TutorSession => ({
  id, day, start_time, end_time, subject: 'S', tutor: 'T', category: 'Math',
  description: 'D', room: 'R', lat: 0, lng: 0, seats: 1, color: '#000000',
});

test('returns the session that overlaps', () => {
  const booked = [make(2, 'Mon', '15:00', '16:30')];
  expect(hasConflict(make(1, 'Mon', '15:30', '17:00'), booked)?.id).toBe(2);
});

test('touching times do not conflict', () => {
  const booked = [make(2, 'Mon', '13:00', '14:30')];
  expect(hasConflict(make(1, 'Mon', '14:30', '16:00'), booked)).toBeNull();
});

test('different days do not conflict', () => {
  const booked = [make(2, 'Tue', '15:00', '16:30')];
  expect(hasConflict(make(1, 'Mon', '15:00', '16:30'), booked)).toBeNull();
});

test('an empty list has no conflict', () => {
  expect(hasConflict(make(1, 'Mon', '15:00', '16:30'), [])).toBeNull();
});
