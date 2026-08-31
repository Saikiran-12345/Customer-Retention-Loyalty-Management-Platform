import { describe, it, expect, beforeEach } from 'vitest';
import { securityAuditTrailService } from '../services/securityAuditTrailService';

describe('Security Audit Trail Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded security audit logs', () => {
    const list = securityAuditTrailService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('logs security event item', () => {
    const rec = securityAuditTrailService.logEvent(
      'CUSTOMER_EXPORT',
      'Sarah Jenkins',
      'sarah@company.com',
      'Exported profiles'
    );

    expect(rec.id).toBeDefined();
    expect(rec.status).toBe('SUCCESS');
  });
});
