import type { TutorSession } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

const base: TutorSession = {
  id: 1, subject: 'Web Development', tutor: 'Lea Ramos', category: 'Programming',
  description: 'HTML basics', day: 'Tue', start_time: '13:00', end_time: '14:30',
  room: 'Lab 1', lat: 8.4542, lng: 124.6319, seats: 6, color: '#0891B2',
};
const data: TutorSession[] = [
  base,
  { ...base, id: 2, subject: 'Calculus 1', tutor: 'Miguel Santos', category: 'Math' },
];

test('finds by subject, ignoring letter case', () => {
  expect(filterSessions(data, 'WEB', 'All').map((s) => s.id)).toEqual([1]);
});

test('finds by tutor name', () => {
  expect(filterSessions(data, 'miguel', 'All').map((s) => s.id)).toEqual([2]);
});

test('search and category work together', () => {
  expect(filterSessions(data, 'web', 'Math')).toEqual([]);
});
