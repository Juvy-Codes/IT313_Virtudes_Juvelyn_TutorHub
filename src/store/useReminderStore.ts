import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// booking id -> notification id, so a second tap can cancel the reminder.
type ReminderState = {
  ids: Record<number, string>;
  save: (bookingId: number, notificationId: string) => void;
  remove: (bookingId: number) => void;
};

export const useReminderStore = create<ReminderState>()(
  persist(
    (set) => ({
      ids: {},
      save: (bookingId, notificationId) =>
        set((s) => ({ ids: { ...s.ids, [bookingId]: notificationId } })),
      remove: (bookingId) =>
        set((s) => {
          const ids = { ...s.ids };
          delete ids[bookingId];
          return { ids };
        }),
    }),
    { name: 'tutorhub:reminders:v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
