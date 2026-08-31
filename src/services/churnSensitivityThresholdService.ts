/**
 * Customer Churn Sensitivity Matrix Service
 */

import { storageService } from './storageService';

export interface SensitivityMatrixRule {
  id: string;
  segmentName: string; // e.g. "VIP High-LTV Accounts", "New Registrations"
  churnRiskThresholdScore: number;
  sensitivityMultiplier: number;
  autoEscalatedAlertsCount: number;
}

const STORAGE_KEY = 'crm_sensitivity_rules';

export const INITIAL_SENSITIVITY_RULES: SensitivityMatrixRule[] = [
  {
    id: 'sens-1',
    segmentName: 'VIP High-LTV Diamond & Platinum Accounts',
    churnRiskThresholdScore: 50,
    sensitivityMultiplier: 1.5,
    autoEscalatedAlertsCount: 42,
  },
  {
    id: 'sens-2',
    segmentName: 'Standard Bronze & Silver Members',
    churnRiskThresholdScore: 70,
    sensitivityMultiplier: 1.0,
    autoEscalatedAlertsCount: 110,
  },
];

export class ChurnSensitivityThresholdService {
  getAll(): SensitivityMatrixRule[] {
    return storageService.getItem<SensitivityMatrixRule[]>(STORAGE_KEY, INITIAL_SENSITIVITY_RULES);
  }
}

export const churnSensitivityThresholdService = new ChurnSensitivityThresholdService();
