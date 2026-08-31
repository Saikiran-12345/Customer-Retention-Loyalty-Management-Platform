/**
 * Points Expiration & Tier Grace Period Policy Management Service
 */

import { storageService } from './storageService';

export interface TierExpiryPolicy {
  id: string;
  policyName: string;
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  gracePeriodDays: number; // e.g. 30, 60, 90 days
  pointsValidityMonths: number; // e.g. 12, 18, 24 months
  autoSendWarningEmailDays: number; // e.g. 14 days before expiry
  isSoftDowngradeAllowed: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_tier_expiry_policies';

export const INITIAL_EXPIRY_POLICIES: TierExpiryPolicy[] = [
  {
    id: 'pol-1',
    policyName: 'Silver Tier 30-Day Grace Period Policy',
    tierName: 'Silver',
    gracePeriodDays: 30,
    pointsValidityMonths: 12,
    autoSendWarningEmailDays: 14,
    isSoftDowngradeAllowed: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pol-2',
    policyName: 'Gold Tier 60-Day Grace Period Policy',
    tierName: 'Gold',
    gracePeriodDays: 60,
    pointsValidityMonths: 18,
    autoSendWarningEmailDays: 21,
    isSoftDowngradeAllowed: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pol-3',
    policyName: 'VIP Diamond 90-Day Grace Period Policy',
    tierName: 'Diamond',
    gracePeriodDays: 90,
    pointsValidityMonths: 24,
    autoSendWarningEmailDays: 30,
    isSoftDowngradeAllowed: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class LoyaltyTierExpiryPolicyService {
  getAll(): TierExpiryPolicy[] {
    return storageService.getItem<TierExpiryPolicy[]>(STORAGE_KEY, INITIAL_EXPIRY_POLICIES);
  }

  createPolicy(policy: Omit<TierExpiryPolicy, 'id' | 'createdAt'>): TierExpiryPolicy {
    const list = this.getAll();
    const item: TierExpiryPolicy = {
      ...policy,
      id: `pol-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const loyaltyTierExpiryPolicyService = new LoyaltyTierExpiryPolicyService();
