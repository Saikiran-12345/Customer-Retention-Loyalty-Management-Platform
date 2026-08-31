import { describe, it, expect, beforeEach } from 'vitest';
import { communicationLogService } from '../services/communicationLogService';

describe('Communication Log Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded communication contact logs', () => {
    const logs = communicationLogService.getAll();
    expect(logs.length).toBeGreaterThan(0);
  });

  it('logs new customer contact history entry', () => {
    const entry = communicationLogService.logCommunication(
      'cust-101',
      'Alex Morgan',
      'phone',
      'outbound',
      'Loyalty Anniversary Followup',
      'Discussed points redemption catalog items'
    );

    expect(entry.id).toBeDefined();
    expect(entry.channel).toBe('phone');
  });
});
