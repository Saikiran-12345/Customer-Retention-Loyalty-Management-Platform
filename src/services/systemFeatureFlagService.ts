/**
 * System Global Configuration & Feature Flag Management Service
 */

import { storageService } from './storageService';

export interface FeatureFlagItem {
  id: string;
  flagKey: string;
  flagName: string;
  description: string;
  isEnabled: boolean;
  category: 'loyalty' | 'retention' | 'analytics' | 'integrations' | 'security';
  rolloutPercentage: number;
  lastModifiedBy: string;
  updatedAt: string;
}

const STORAGE_KEY = 'crm_feature_flags';

export const INITIAL_FEATURE_FLAGS: FeatureFlagItem[] = [
  {
    id: 'flag-1',
    flagKey: 'enable_ai_next_best_action',
    flagName: 'AI Next-Best-Action Recommendation Widget',
    description: 'Enables machine learning recommendations on customer detail profile drawers.',
    isEnabled: true,
    category: 'retention',
    rolloutPercentage: 100,
    lastModifiedBy: 'Admin (saikiran)',
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'flag-2',
    flagKey: 'enable_gamification_streak_badges',
    flagName: 'Customer Gamification Streaks & Badges',
    description: 'Enables monthly purchase streak challenges and digital achievement badges.',
    isEnabled: true,
    category: 'loyalty',
    rolloutPercentage: 100,
    lastModifiedBy: 'Admin (saikiran)',
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'flag-3',
    flagKey: 'enable_3year_ltv_forecasting',
    flagName: '36-Month LTV Cohort Forecast Curves',
    description: 'Enables predictive retention decay and 3-year LTV waterfall curves.',
    isEnabled: true,
    category: 'analytics',
    rolloutPercentage: 100,
    lastModifiedBy: 'Admin (saikiran)',
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SystemFeatureFlagService {
  getAll(): FeatureFlagItem[] {
    return storageService.getItem<FeatureFlagItem[]>(STORAGE_KEY, INITIAL_FEATURE_FLAGS);
  }

  toggleFlag(id: string): FeatureFlagItem | null {
    const list = this.getAll();
    const item = list.find(f => f.id === id);
    if (!item) return null;

    item.isEnabled = !item.isEnabled;
    item.updatedAt = new Date().toISOString();

    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const systemFeatureFlagService = new SystemFeatureFlagService();
