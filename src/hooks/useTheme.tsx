import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Theme } from '../types';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('dark');

  // Initialize theme on mount
  useEffect(() => {
    const stored = localStorage.getItem('biblioSphere_theme') as Theme;
    const initialTheme = stored || 'dark';
    setTheme(initialTheme);
  }, []);

  // Apply theme changes to DOM
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    
    // Remove both classes first
    root.classList.remove('dark', 'light');
    body.classList.remove('dark', 'light');
    
    // Add the current theme class
    root.classList.add(theme);
    body.classList.add(theme);
    
    // Store in localStorage
    localStorage.setItem('biblioSphere_theme', theme);
    
    console.log('Theme applied:', theme); // Debug log
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      console.log('Toggling theme from', prev, 'to', newTheme); // Debug log
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};