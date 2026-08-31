import { describe, it, expect, beforeEach } from 'vitest';
import { loyaltyPromotionService } from '../services/loyaltyPromotionService';

describe('Loyalty Promotion Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches active promotional campaigns', () => {
    const promos = loyaltyPromotionService.getAll();
    expect(promos.length).toBeGreaterThan(0);
  });

  it('creates new double points loyalty campaign', () => {
    const promo = loyaltyPromotionService.createPromotion({
      name: 'Black Friday 3x Triple Points',
      code: 'BLACKFRIDAY3X',
      description: 'Triple points promotion',
      multiplier: 3.0,
      bonusPointsFlat: 500,
      targetTier: 'all',
      startDate: '2024-11-20',
      endDate: '2024-11-30',
      isActive: true,
    });

    expect(promo.id).toBeDefined();
    expect(promo.multiplier).toBe(3.0);
  });
});
