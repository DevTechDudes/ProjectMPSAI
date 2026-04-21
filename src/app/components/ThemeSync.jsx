'use client';
import { useContext, useEffect } from 'react';
import { SettingsContext } from '../../context/SettingsContext';

export default function ThemeSync() {
  const { settings } = useContext(SettingsContext);
  
  useEffect(() => {
    if (settings) {
      if (settings.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [settings]);
  
  return null;
}