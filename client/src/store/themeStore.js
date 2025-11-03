import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set, get) => ({
      isDark: true,
      
      toggleTheme: () => {
        const { isDark } = get();
        set({ isDark: !isDark });
        
        if (!isDark) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      setDarkTheme: () => {
        set({ isDark: true });
        document.documentElement.classList.add('dark');
      },
      
      setLightTheme: () => {
        set({ isDark: false });
        document.documentElement.classList.remove('dark');
      },
    }),
    {
      name: 'eventia-theme',
    }
  )
);