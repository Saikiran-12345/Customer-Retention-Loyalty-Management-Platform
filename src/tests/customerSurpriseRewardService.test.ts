import { describe, it, expect, beforeEach } from 'vitest';
import { customerSurpriseRewardService } from '../services/customerSurpriseRewardService';

describe('Customer Surprise Reward Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded surprise & delight gifts', () => {
    const list = customerSurpriseRewardService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new surprise & delight gift campaign', () => {
    const gift = customerSurpriseRewardService.createSurpriseGift({
      giftTitle: 'Holiday Special Bonus',
      triggerEvent: 'random_act_of_kindness',
      rewardType: 'bonus_points',
      rewardAmount: 1000,
      isActive: true,
    });

    expect(gift.id).toBeDefined();
    expect(gift.rewardAmount).toBe(1000);
  });
});
