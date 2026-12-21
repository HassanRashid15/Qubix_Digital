import { useTheme as useNextTheme } from 'next-themes';
import type { Theme } from '../types';

export function useTheme() {
  const { theme, setTheme, systemTheme } = useNextTheme();
  
  const currentTheme = theme === 'system' ? systemTheme : theme;
  
  return {
    theme: currentTheme as Theme,
    setTheme: setTheme as (theme: Theme) => void,
    systemTheme: systemTheme as Theme,
    isDark: currentTheme === 'dark',
    isLight: currentTheme === 'light',
  };
}
