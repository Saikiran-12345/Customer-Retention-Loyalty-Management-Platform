import { describe, it, expect, beforeEach } from 'vitest';
import { giftCardService } from '../services/giftCardService';

describe('Gift Card Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded gift card vouchers', () => {
    const list = giftCardService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('issues new digital gift card code', () => {
    const card = giftCardService.issueGiftCard(100, 'cust-101', 'Alex Morgan');
    expect(card.id).toBeDefined();
    expect(card.code).toContain('GC-100-');
    expect(card.remainingBalance).toBe(100);
  });

  it('validates issued gift card voucher code', () => {
    const card = giftCardService.issueGiftCard(50, 'cust-101', 'Alex Morgan');
    const res = giftCardService.getValidCard(card.code);
    expect(res.isValid).toBe(true);
    expect(res.card?.remainingBalance).toBe(50);
  });
});
