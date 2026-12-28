import type { Category, TutorSession } from '@/types/tutoring';

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: Category | 'All',
): TutorSession[] {
  const word = query.trim().toLowerCase();
  return sessions.filter((s) => {
    const textMatch =
      s.subject.toLowerCase().includes(word) || s.tutor.toLowerCase().includes(word);
    return textMatch && (category === 'All' || s.category === category);
  });
}
