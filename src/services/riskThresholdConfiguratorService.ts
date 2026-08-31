/**
 * Churn Risk Score Model Sensitivity & Threshold Service
 */

import { storageService } from './storageService';

export interface RiskThresholdConfig {
  id: string;
  inactivityWeightPct: number;
  npsScoreWeightPct: number;
  supportTicketWeightPct: number;
  highRiskCutoffScore: number; // e.g. 70
  mediumRiskCutoffScore: number; // e.g. 40
  isAutoEscalationEnabled: boolean;
}

const STORAGE_KEY = 'crm_risk_threshold_config';

export const INITIAL_RISK_CONFIG: RiskThresholdConfig = {
  id: 'risk-cfg-1',
  inactivityWeightPct: 45,
  npsScoreWeightPct: 35,
  supportTicketWeightPct: 20,
  highRiskCutoffScore: 70,
  mediumRiskCutoffScore: 40,
  isAutoEscalationEnabled: true,
};

export class RiskThresholdConfiguratorService {
  getConfig(): RiskThresholdConfig {
    return storageService.getItem<RiskThresholdConfig>(STORAGE_KEY, INITIAL_RISK_CONFIG);
  }

  updateConfig(updates: Partial<RiskThresholdConfig>): RiskThresholdConfig {
    const current = this.getConfig();
    const updated = { ...current, ...updates };
    storageService.setItem(STORAGE_KEY, updated);
    return updated;
  }
}

export const riskThresholdConfiguratorService = new RiskThresholdConfiguratorService();
