import { supabase } from './supabase';
import type { TutorSession } from '@/types/tutoring';
import { sortBySchedule } from '@/utils/schedule';

export async function getSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase.from('sessions').select('*');
  if (error) throw new Error(error.message);
  return sortBySchedule(data as TutorSession[]);
}
