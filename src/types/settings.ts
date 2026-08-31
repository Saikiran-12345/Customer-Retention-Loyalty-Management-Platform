/**
 * Application Settings and Preferences domain types
 */

export interface SystemCurrencySetting {
  code: 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'JPY' | 'INR';
  symbol: string;
  position: 'before' | 'after';
}

export interface LoyaltyProgramSettings {
  enabled: boolean;
  pointsEarnRate: number; // e.g. 1 point per $1 spent
  pointsExpiryDays: number; // e.g. 365 days
  bronzeMinPoints: number;
  silverMinPoints: number;
  goldMinPoints: number;
  platinumMinPoints: number;
  diamondMinPoints: number;
  pointsToCurrencyRatio: number; // e.g. 100 points = $5 discount ($0.05 per point)
  autoUpgradeTiers: boolean;
}

export interface RetentionThresholdSettings {
  atRiskInactivityDays: number; // e.g. 60 days
  churnedInactivityDays: number; // e.g. 180 days
  highValueSpendThreshold: number; // e.g. $1000
  lowNpsThreshold: number; // e.g. 6 (detractors)
  autoCreateFollowupForAtRisk: boolean;
}

export interface NotificationSettings {
  enableDesktopToasts: boolean;
  notifyOnOverdueTask: boolean;
  notifyOnAtRiskCustomer: boolean;
  notifyOnExpiringReward: boolean;
  notifyOnLowFeedbackRating: boolean;
  dailyDigestEnabled: boolean;
}

export interface AppSettings {
  companyName: string;
  supportEmail: string;
  theme: 'light' | 'dark' | 'system';
  currency: SystemCurrencySetting;
  loyalty: LoyaltyProgramSettings;
  retention: RetentionThresholdSettings;
  notifications: NotificationSettings;
  rowsPerPage: number;
}
