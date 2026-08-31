import { describe, it, expect } from 'vitest';
import { dataBackupRestoreService } from '../services/dataBackupRestoreService';

describe('Data Backup & Restore Service Unit Tests', () => {
  it('creates backup payload and validates JSON format', () => {
    const payload = dataBackupRestoreService.createBackupPayload();
    expect(payload.version).toBe('1.0.0');
    expect(payload.customers.length).toBeGreaterThan(0);

    const jsonStr = JSON.stringify(payload);
    const res = dataBackupRestoreService.validateBackup(jsonStr);
    expect(res.isValid).toBe(true);
  });
});
