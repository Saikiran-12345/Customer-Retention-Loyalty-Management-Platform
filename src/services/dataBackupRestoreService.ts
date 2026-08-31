/**
 * Full Database Backup, Serialization & Restore Validation Service
 */

import { storageService } from './storageService';
import { validateImportedJsonPayload, DataValidationReport } from '../utils/dataValidationEngine';
import { customerService } from './customerService';
import { purchaseService } from './purchaseService';
import { loyaltyService } from './loyaltyService';

export interface FullBackupPayload {
  version: string;
  exportedAt: string;
  customers: any[];
  purchases: any[];
  rewards: any[];
}

export class DataBackupRestoreService {
  createBackupPayload(): FullBackupPayload {
    return {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      customers: customerService.getAll(),
      purchases: purchaseService.getAll(),
      rewards: loyaltyService.getRewards(),
    };
  }

  validateBackup(jsonString: string): { isValid: boolean; report: DataValidationReport; payload?: FullBackupPayload } {
    try {
      const payload = JSON.parse(jsonString);
      const report = validateImportedJsonPayload(payload);
      return {
        isValid: report.isValid,
        report,
        payload: report.isValid ? payload : undefined,
      };
    } catch (err: any) {
      return {
        isValid: false,
        report: {
          isValid: false,
          totalCustomersChecked: 0,
          totalOrdersChecked: 0,
          totalRewardsChecked: 0,
          errors: [`JSON Syntax Error: ${err.message}`],
          warnings: [],
        },
      };
    }
  }

  restoreFromPayload(payload: FullBackupPayload): boolean {
    if (payload.customers) storageService.setItem('crm_customers', payload.customers);
    if (payload.purchases) storageService.setItem('crm_purchases', payload.purchases);
    if (payload.rewards) storageService.setItem('crm_rewards', payload.rewards);
    return true;
  }
}

export const dataBackupRestoreService = new DataBackupRestoreService();
