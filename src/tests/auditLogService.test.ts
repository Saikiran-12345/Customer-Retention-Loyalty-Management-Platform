import { describe, it, expect, beforeEach } from 'vitest';
import { auditLogService } from '../services/auditLogService';

describe('Audit Log Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded audit logs', () => {
    const logs = auditLogService.getAll();
    expect(logs.length).toBeGreaterThan(0);
  });

  it('records new audit trail entry', () => {
    const log = auditLogService.logEvent(
      'admin@example.com',
      'admin',
      'create',
      'customers',
      'Created new customer account profile',
      'cust-999'
    );

    expect(log.id).toBeDefined();
    expect(log.actionType).toBe('create');
    const updated = auditLogService.getAll();
    expect(updated[0].id).toBe(log.id);
  });
});
