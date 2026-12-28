import { supabase } from './supabase';
import type { Booking } from '@/types/tutoring';

export type NewBooking = { sessionId: number; studentId: string; topic: string };

// No user filter here on purpose: Row Level Security returns only your own rows.
export async function getBookings(): Promise<Booking[]> {
  const { data, error } = await supabase.from('bookings').select('*').order('created_at');
  if (error) throw new Error(error.message);
  return data as Booking[];
}

export async function createBooking({ sessionId, studentId, topic }: NewBooking): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .insert({ session_id: sessionId, student_id: studentId, topic });
  if (error) {
    // 23505 = unique rule broken (same user and same session)
    throw new Error(error.code === '23505' ? 'already booked' : error.message);
  }
}

export async function cancelBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function markCheckedIn(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', id);
  if (error) throw new Error(error.message);
}
