import { describe, it, expect, beforeEach } from 'vitest';
import { customerLoyaltyGamificationService } from '../services/customerLoyaltyGamificationService';

describe('Customer Loyalty Gamification Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded gamification badges', () => {
    const list = customerLoyaltyGamificationService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new gamification badge challenge', () => {
    const badge = customerLoyaltyGamificationService.addBadge({
      badgeTitle: 'Early Bird Shopper',
      category: 'purchase_streak',
      description: 'Ordered before 9 AM',
      iconName: 'Clock',
      bonusPointsReward: 150,
      requiredTargetValue: 1,
    });

    expect(badge.id).toBeDefined();
    expect(badge.badgeTitle).toBe('Early Bird Shopper');
  });
});
