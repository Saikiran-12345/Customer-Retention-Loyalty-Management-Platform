/**
 * Customer Retention & Loyalty Management Platform - Master Loyalty Tier & Points Rules Matrix
 * 
 * Provides tier threshold calculations, point expiry decay curves, reward redemption catalogs, and perk rules.
 */

export interface TierMatrixRule {
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  annualSpendThresholdUsd: number;
  pointsEarnedPerDollarSpent: number; // e.g. 1.0, 1.25, 1.5, 1.75, 2.0
  pointExpiryMonths: number; // e.g. 12, 18, 24, 36, 0 (Never)
  birthdayBonusPoints: number;
  freeShippingQualified: boolean;
  vipEventAccessQualified: boolean;
  prioritySupportSlaHours: number;
}

export const MASTER_TIER_RULES: TierMatrixRule[] = [
  {
    tierName: 'Bronze',
    annualSpendThresholdUsd: 0,
    pointsEarnedPerDollarSpent: 1.0,
    pointExpiryMonths: 12,
    birthdayBonusPoints: 100,
    freeShippingQualified: false,
    vipEventAccessQualified: false,
    prioritySupportSlaHours: 24,
  },
  {
    tierName: 'Silver',
    annualSpendThresholdUsd: 500,
    pointsEarnedPerDollarSpent: 1.25,
    pointExpiryMonths: 18,
    birthdayBonusPoints: 250,
    freeShippingQualified: true,
    vipEventAccessQualified: false,
    prioritySupportSlaHours: 12,
  },
  {
    tierName: 'Gold',
    annualSpendThresholdUsd: 1500,
    pointsEarnedPerDollarSpent: 1.5,
    pointExpiryMonths: 24,
    birthdayBonusPoints: 500,
    freeShippingQualified: true,
    vipEventAccessQualified: true,
    prioritySupportSlaHours: 4,
  },
  {
    tierName: 'Platinum',
    annualSpendThresholdUsd: 3500,
    pointsEarnedPerDollarSpent: 1.75,
    pointExpiryMonths: 36,
    birthdayBonusPoints: 1000,
    freeShippingQualified: true,
    vipEventAccessQualified: true,
    prioritySupportSlaHours: 1,
  },
  {
    tierName: 'Diamond',
    annualSpendThresholdUsd: 7500,
    pointsEarnedPerDollarSpent: 2.0,
    pointExpiryMonths: 0, // Never expire
    birthdayBonusPoints: 2500,
    freeShippingQualified: true,
    vipEventAccessQualified: true,
    prioritySupportSlaHours: 0.25, // 15 mins
  },
];

export interface RewardRedemptionOption {
  rewardId: string;
  rewardTitle: string;
  pointsRequired: number;
  dollarValueEquivalentUsd: number;
  rewardCategory: 'discount_voucher' | 'free_product' | 'gift_card' | 'vip_experience';
  isPopular: boolean;
}

export const MASTER_REWARD_CATALOG: RewardRedemptionOption[] = [
  {
    rewardId: 'RWD_10_OFF',
    rewardTitle: '$10 Off Storewide Discount Voucher',
    pointsRequired: 1000,
    dollarValueEquivalentUsd: 10.0,
    rewardCategory: 'discount_voucher',
    isPopular: true,
  },
  {
    rewardId: 'RWD_25_OFF',
    rewardTitle: '$25 Off Premium Discount Voucher',
    pointsRequired: 2250,
    dollarValueEquivalentUsd: 25.0,
    rewardCategory: 'discount_voucher',
    isPopular: true,
  },
  {
    rewardId: 'RWD_FREE_SHIPPING',
    rewardTitle: 'Free Express Freight Shipping Pass',
    pointsRequired: 500,
    dollarValueEquivalentUsd: 12.0,
    rewardCategory: 'discount_voucher',
    isPopular: false,
  },
  {
    rewardId: 'RWD_LEATHER_KIT',
    rewardTitle: 'Premium Leather Care Maintenance Gift Kit',
    pointsRequired: 3500,
    dollarValueEquivalentUsd: 45.0,
    rewardCategory: 'free_product',
    isPopular: true,
  },
  {
    rewardId: 'RWD_VIP_CONCERT',
    rewardTitle: 'VIP Private Backstage Experience Pass',
    pointsRequired: 15000,
    dollarValueEquivalentUsd: 250.0,
    rewardCategory: 'vip_experience',
    isPopular: false,
  },
];

export function calculateEarnedPoints(spendAmountUsd: number, tierName: TierMatrixRule['tierName']): number {
  const rule = MASTER_TIER_RULES.find(r => r.tierName === tierName) || MASTER_TIER_RULES[0];
  return Math.floor(spendAmountUsd * rule.pointsEarnedPerDollarSpent);
}
