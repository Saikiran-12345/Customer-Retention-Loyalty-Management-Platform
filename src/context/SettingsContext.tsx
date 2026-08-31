import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppSettings } from '../types';
import { settingsService } from '../services/settingsService';

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  resetSettings: () => void;
  toggleTheme: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => settingsService.getSettings());

  useEffect(() => {
    // Sync document dark mode attribute
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const updateSettings = (updates: Partial<AppSettings>) => {
    const updated = settingsService.updateSettings(updates);
    setSettings(updated);
  };

  const resetSettings = () => {
    settingsService.resetToDefaults();
    const fresh = settingsService.getSettings();
    setSettings(fresh);
  };

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: newTheme });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings, toggleTheme }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
