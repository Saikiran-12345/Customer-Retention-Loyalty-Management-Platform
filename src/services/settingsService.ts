/**
 * Settings & Local Storage Backup Engine
 */

import { storageService } from './storageService';
import { AppSettings } from '../types';
import { INITIAL_SETTINGS } from '../constants/initialData';

const SETTINGS_KEY = 'crm_app_settings';

export class SettingsService {
  getSettings(): AppSettings {
    return storageService.getItem<AppSettings>(SETTINGS_KEY, INITIAL_SETTINGS);
  }

  updateSettings(updates: Partial<AppSettings>): AppSettings {
    const current = this.getSettings();
    const updated: AppSettings = {
      ...current,
      ...updates,
      loyalty: { ...current.loyalty, ...(updates.loyalty || {}) },
      retention: { ...current.retention, ...(updates.retention || {}) },
      notifications: { ...current.notifications, ...(updates.notifications || {}) },
    };

    storageService.setItem(SETTINGS_KEY, updated);
    return updated;
  }

  resetToDefaults(): void {
    storageService.clearAll();
  }
}

export const settingsService = new SettingsService();
