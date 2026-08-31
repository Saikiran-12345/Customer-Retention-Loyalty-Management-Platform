/**
 * Referral Program Incentive & Bonus Rule Configurator Service
 */

import { storageService } from './storageService';

export interface ReferralRewardRule {
  id: string;
  ruleName: string;
  referrerPointsBonus: number;
  refereeDiscountAmount: number;
  minPurchaseRequired: number;
  qualifyingTierRequired?: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_referral_rules';

export const DEFAULT_REFERRAL_RULES: ReferralRewardRule[] = [
  {
    id: 'ref-rule-1',
    ruleName: 'Standard $10 Off / 500 Bonus Points Referral',
    referrerPointsBonus: 500,
    refereeDiscountAmount: 10,
    minPurchaseRequired: 25,
    isActive: true,
  },
  {
    id: 'ref-rule-2',
    ruleName: 'VIP Partner 1,000 Bonus Points Referral',
    referrerPointsBonus: 1000,
    refereeDiscountAmount: 20,
    minPurchaseRequired: 50,
    qualifyingTierRequired: 'Gold',
    isActive: true,
  },
];

export class ReferralRewardRuleService {
  getAll(): ReferralRewardRule[] {
    return storageService.getItem<ReferralRewardRule[]>(STORAGE_KEY, DEFAULT_REFERRAL_RULES);
  }

  createRule(rule: Omit<ReferralRewardRule, 'id'>): ReferralRewardRule {
    const list = this.getAll();
    const newRule: ReferralRewardRule = {
      ...rule,
      id: `ref-rule-${Date.now()}`,
    };

    list.unshift(newRule);
    storageService.setItem(STORAGE_KEY, list);
    return newRule;
  }
}

export const referralRewardRuleService = new ReferralRewardRuleService();
