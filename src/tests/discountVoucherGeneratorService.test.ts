import { describe, it, expect, beforeEach } from 'vitest';
import { discountVoucherGeneratorService } from '../services/discountVoucherGeneratorService';

describe('Discount Voucher Generator Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded discount voucher batches', () => {
    const list = discountVoucherGeneratorService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('generates new bulk voucher batch', () => {
    const batch = discountVoucherGeneratorService.generateBatch({
      batchName: 'Summer Promo',
      codePrefix: 'SUMMER25',
      discountType: 'percentage',
      discountValue: 25,
      totalVouchersGenerated: 100,
      minSubtotal: 50,
      expiresAt: new Date().toISOString(),
    });

    expect(batch.id).toBeDefined();
    expect(batch.codePrefix).toBe('SUMMER25');
  });
});
