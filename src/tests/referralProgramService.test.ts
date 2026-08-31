import { describe, it, expect, beforeEach } from 'vitest';
import { referralProgramService } from '../services/referralProgramService';

describe('Referral Program Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded referral records', () => {
    const referrals = referralProgramService.getAll();
    expect(referrals.length).toBeGreaterThan(0);
  });

  it('creates new referral invite', () => {
    const ref = referralProgramService.createReferral('cust-101', 'Alex Morgan', 'newfriend@example.com');
    expect(ref.id).toBeDefined();
    expect(ref.referralCode).toContain('REF-');
    expect(ref.status).toBe('pending');
  });

  it('completes pending referral and awards bonus points', () => {
    const ref = referralProgramService.createReferral('cust-101', 'Alex Morgan', 'newfriend2@example.com');
    const updated = referralProgramService.completeReferral(ref.id);
    expect(updated?.status).toBe('rewarded');
    expect(updated?.completedAt).not.toBeNull();
  });
});
