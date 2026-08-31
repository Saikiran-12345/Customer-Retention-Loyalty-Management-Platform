import { describe, it, expect } from 'vitest';
import { evaluateCustomerBadges } from '../utils/loyaltyGamificationEngine';
import { INITIAL_BADGES } from '../services/customerLoyaltyGamificationService';
import { INITIAL_CUSTOMERS } from '../constants/initialData';

describe('Loyalty Gamification Engine Unit Tests', () => {
  it('evaluates customer badge unlock status and progress percentage', () => {
    const list = evaluateCustomerBadges(INITIAL_CUSTOMERS[0], INITIAL_BADGES);
    expect(list.length).toBe(INITIAL_BADGES.length);
    list.forEach(res => {
      expect(res.badgeId).toBeDefined();
      expect(typeof res.isUnlocked).toBe('boolean');
    });
  });
});
