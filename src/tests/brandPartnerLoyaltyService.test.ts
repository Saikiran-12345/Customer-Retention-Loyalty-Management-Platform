import { describe, it, expect, beforeEach } from 'vitest';
import { brandPartnerLoyaltyService } from '../services/brandPartnerLoyaltyService';

describe('Brand Partner Loyalty Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded brand partner reward items', () => {
    const list = brandPartnerLoyaltyService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new brand partner reward item', () => {
    const partner = brandPartnerLoyaltyService.addPartner({
      brandName: 'Nike',
      perkDescription: '$20 Gift Card',
      category: 'fashion',
      pointsRequired: 1200,
      voucherCodeFormat: 'NKE-XXXX',
      partnerWebsite: 'https://nike.com',
      isActive: true,
    });

    expect(partner.id).toBeDefined();
    expect(partner.brandName).toBe('Nike');
  });
});
