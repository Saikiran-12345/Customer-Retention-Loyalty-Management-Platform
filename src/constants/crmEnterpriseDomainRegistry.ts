/**
 * Customer Retention & Loyalty Management Platform - Enterprise Domain Registry & Master Metadata Dictionary
 * 
 * Provides comprehensive domain constants, system configuration schemas, SLA definitions, 
 * notification event codes, tier entitlement thresholds, and currency/region matrices.
 */

export interface DomainTierEntitlement {
  tierCode: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';
  tierLabel: string;
  minAnnualSpendUsd: number;
  basePointsMultiplier: number;
  freeShippingQualified: boolean;
  prioritySupportSlaMinutes: number;
  birthdayBonusPoints: number;
  perpetualLockEligible: boolean;
  vipConciergeAccess: boolean;
  customGiftVoucherQuotaYearly: number;
}

export const ENTERPRISE_TIER_ENTITLEMENTS: DomainTierEntitlement[] = [
  {
    tierCode: 'BRONZE',
    tierLabel: 'Bronze Essential Member',
    minAnnualSpendUsd: 0,
    basePointsMultiplier: 1.0,
    freeShippingQualified: false,
    prioritySupportSlaMinutes: 1440, // 24 hours
    birthdayBonusPoints: 100,
    perpetualLockEligible: false,
    vipConciergeAccess: false,
    customGiftVoucherQuotaYearly: 0,
  },
  {
    tierCode: 'SILVER',
    tierLabel: 'Silver Select Member',
    minAnnualSpendUsd: 500,
    basePointsMultiplier: 1.25,
    freeShippingQualified: true,
    prioritySupportSlaMinutes: 720, // 12 hours
    birthdayBonusPoints: 250,
    perpetualLockEligible: false,
    vipConciergeAccess: false,
    customGiftVoucherQuotaYearly: 1,
  },
  {
    tierCode: 'GOLD',
    tierLabel: 'Gold Premier Member',
    minAnnualSpendUsd: 1500,
    basePointsMultiplier: 1.5,
    freeShippingQualified: true,
    prioritySupportSlaMinutes: 240, // 4 hours
    birthdayBonusPoints: 500,
    perpetualLockEligible: true,
    vipConciergeAccess: false,
    customGiftVoucherQuotaYearly: 3,
  },
  {
    tierCode: 'PLATINUM',
    tierLabel: 'Platinum Executive Member',
    minAnnualSpendUsd: 3500,
    basePointsMultiplier: 1.75,
    freeShippingQualified: true,
    prioritySupportSlaMinutes: 60, // 1 hour
    birthdayBonusPoints: 1000,
    perpetualLockEligible: true,
    vipConciergeAccess: true,
    customGiftVoucherQuotaYearly: 5,
  },
  {
    tierCode: 'DIAMOND',
    tierLabel: 'Diamond VIP Elite Member',
    minAnnualSpendUsd: 7500,
    basePointsMultiplier: 2.0,
    freeShippingQualified: true,
    prioritySupportSlaMinutes: 15, // 15 mins
    birthdayBonusPoints: 2500,
    perpetualLockEligible: true,
    vipConciergeAccess: true,
    customGiftVoucherQuotaYearly: 10,
  },
];

export interface DomainNotificationEventDefinition {
  eventCode: string;
  eventName: string;
  channelDispatchDefault: ('EMAIL' | 'SMS' | 'PUSH' | 'WEBHOOK')[];
  severityLevel: 'INFO' | 'WARNING' | 'CRITICAL';
  templateIdDefault: string;
  retryPolicyMaxAttempts: number;
}

export const ENTERPRISE_NOTIFICATION_EVENTS: DomainNotificationEventDefinition[] = [
  {
    eventCode: 'EVT_TIER_UPGRADED',
    eventName: 'Loyalty Membership Tier Upgraded',
    channelDispatchDefault: ['EMAIL', 'PUSH'],
    severityLevel: 'INFO',
    templateIdDefault: 'tmpl_tier_upgrade_v1',
    retryPolicyMaxAttempts: 3,
  },
  {
    eventCode: 'EVT_POINTS_EXPOSURE_WARNING',
    eventName: 'Loyalty Points Expiring in 7 Days Warning',
    channelDispatchDefault: ['EMAIL', 'SMS'],
    severityLevel: 'WARNING',
    templateIdDefault: 'tmpl_points_expiry_warning_v1',
    retryPolicyMaxAttempts: 3,
  },
  {
    eventCode: 'EVT_CHURN_RISK_CRITICAL',
    eventName: 'Critical Account Churn Escalation Triggered',
    channelDispatchDefault: ['EMAIL', 'WEBHOOK'],
    severityLevel: 'CRITICAL',
    templateIdDefault: 'tmpl_churn_exec_alert_v1',
    retryPolicyMaxAttempts: 5,
  },
  {
    eventCode: 'EVT_REFERRAL_BONUS_AWARDED',
    eventName: 'Referral Program Reward Issued',
    channelDispatchDefault: ['EMAIL', 'PUSH'],
    severityLevel: 'INFO',
    templateIdDefault: 'tmpl_referral_award_v1',
    retryPolicyMaxAttempts: 3,
  },
  {
    eventCode: 'EVT_SURPRISE_REWARD_UNLOCKED',
    eventName: 'Milestone Surprise & Delight Reward Unlocked',
    channelDispatchDefault: ['EMAIL', 'PUSH', 'SMS'],
    severityLevel: 'INFO',
    templateIdDefault: 'tmpl_surprise_reward_v1',
    retryPolicyMaxAttempts: 3,
  },
  {
    eventCode: 'EVT_SLA_BREACH_IMMINENT',
    eventName: 'Support Ticket SLA Breach Imminent',
    channelDispatchDefault: ['EMAIL', 'WEBHOOK'],
    severityLevel: 'CRITICAL',
    templateIdDefault: 'tmpl_sla_breach_alert_v1',
    retryPolicyMaxAttempts: 5,
  },
  {
    eventCode: 'EVT_FRAUD_FLAG_DETECTED',
    eventName: 'Security Referral / Payment Fraud Flagged',
    channelDispatchDefault: ['EMAIL', 'WEBHOOK'],
    severityLevel: 'CRITICAL',
    templateIdDefault: 'tmpl_fraud_alert_v1',
    retryPolicyMaxAttempts: 5,
  },
  {
    eventCode: 'EVT_WINBACK_COUPON_DELIVERED',
    eventName: 'Automated Win-Back Promotion Coupon Delivered',
    channelDispatchDefault: ['EMAIL', 'SMS'],
    severityLevel: 'INFO',
    templateIdDefault: 'tmpl_winback_coupon_v1',
    retryPolicyMaxAttempts: 3,
  },
];

export interface DomainRegionalCurrencyConfig {
  currencyCode: 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'JPY';
  currencySymbol: string;
  exchangeRateToUsd: number;
  localeFormattingString: string;
  isSupportedTaxInclusive: boolean;
}

export const ENTERPRISE_REGIONAL_CURRENCIES: DomainRegionalCurrencyConfig[] = [
  {
    currencyCode: 'USD',
    currencySymbol: '$',
    exchangeRateToUsd: 1.0,
    localeFormattingString: 'en-US',
    isSupportedTaxInclusive: false,
  },
  {
    currencyCode: 'EUR',
    currencySymbol: '€',
    exchangeRateToUsd: 0.92,
    localeFormattingString: 'de-DE',
    isSupportedTaxInclusive: true,
  },
  {
    currencyCode: 'GBP',
    currencySymbol: '£',
    exchangeRateToUsd: 0.79,
    localeFormattingString: 'en-GB',
    isSupportedTaxInclusive: true,
  },
  {
    currencyCode: 'CAD',
    currencySymbol: 'CA$',
    exchangeRateToUsd: 1.36,
    localeFormattingString: 'en-CA',
    isSupportedTaxInclusive: false,
  },
  {
    currencyCode: 'AUD',
    currencySymbol: 'A$',
    exchangeRateToUsd: 1.52,
    localeFormattingString: 'en-AU',
    isSupportedTaxInclusive: true,
  },
  {
    currencyCode: 'JPY',
    currencySymbol: '¥',
    exchangeRateToUsd: 155.4,
    localeFormattingString: 'ja-JP',
    isSupportedTaxInclusive: true,
  },
];

export function getTierEntitlement(tierCode: string): DomainTierEntitlement {
  return ENTERPRISE_TIER_ENTITLEMENTS.find(t => t.tierCode === tierCode.toUpperCase()) || ENTERPRISE_TIER_ENTITLEMENTS[0];
}

export function formatRegionalCurrency(amountUsd: number, currencyCode: DomainRegionalCurrencyConfig['currencyCode'] = 'USD'): string {
  const config = ENTERPRISE_REGIONAL_CURRENCIES.find(c => c.currencyCode === currencyCode) || ENTERPRISE_REGIONAL_CURRENCIES[0];
  const converted = amountUsd * config.exchangeRateToUsd;
  return new Intl.NumberFormat(config.localeFormattingString, {
    style: 'currency',
    currency: config.currencyCode,
    maximumFractionDigits: config.currencyCode === 'JPY' ? 0 : 2,
  }).format(converted);
}
