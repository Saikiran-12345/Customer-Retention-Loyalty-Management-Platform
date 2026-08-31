import { describe, it, expect, beforeEach } from 'vitest';
import { npsRecoveryService } from '../services/npsRecoveryService';

describe('NPS Recovery Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded NPS recovery cases', () => {
    const cases = npsRecoveryService.getAll();
    expect(cases.length).toBeGreaterThan(0);
  });

  it('creates new NPS detractor recovery case', () => {
    const c = npsRecoveryService.createRecoveryCase('fb-999', 'cust-101', 'Alex Morgan', 2, 'Delayed delivery issue');
    expect(c.id).toBeDefined();
    expect(c.status).toBe('pending');
  });
});
