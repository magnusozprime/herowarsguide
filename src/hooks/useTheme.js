// src/hooks/useTheme.js
import { useState, useEffect } from 'react';
export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('hwg-theme') || 'dark');
  useEffect(() => {
    document.body.classList.toggle('hwg-light', theme === 'light');
    localStorage.setItem('hwg-theme', theme);
  }, [theme]);
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  return { theme, toggle };
}
