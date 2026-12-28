import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

const light = {
  background: '#F3F4F8', card: '#FFFFFF', text: '#111827', muted: '#4B5563',
  border: '#D1D5DB', header: '#1B1464', primary: '#1B1464', onPrimary: '#FFFFFF',
  accent: '#1B1464', danger: '#B91C1C',
};
const dark: typeof light = {
  background: '#0F1020', card: '#1C1D33', text: '#F9FAFB', muted: '#C7C9D9',
  border: '#3A3C5A', header: '#1B1464', primary: '#A5B4FC', onPrimary: '#111338',
  accent: '#A5B4FC', danger: '#FCA5A5',
};

export type Colors = typeof light;
type ThemeValue = { isDark: boolean; colors: Colors; toggle: () => void };

const KEY = 'tutorhub:theme:v1';
const ThemeContext = createContext<ThemeValue>({ isDark: false, colors: light, toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((v) => setDark(v === 'dark'));
  }, []);

  const toggle = () => {
    AsyncStorage.setItem(KEY, isDark ? 'light' : 'dark');
    setDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ isDark, colors: isDark ? dark : light, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}