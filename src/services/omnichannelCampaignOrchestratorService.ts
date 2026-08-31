/**
 * Multi-Channel Automated Campaign Journey Orchestrator Service
 */

import { storageService } from './storageService';

export interface CampaignOrchestrationItem {
  id: string;
  journeyTitle: string;
  enrolledAudienceCount: number;
  activeStepsCount: number; // e.g. 5 steps (Email -> SMS -> Push -> Voucher)
  completionRatePct: number;
  totalAttributedRevenueUsd: number;
  orchestrationStatus: 'active' | 'paused' | 'draft';
}

const STORAGE_KEY = 'crm_campaign_orchestrations';

export const INITIAL_ORCHESTRATIONS: CampaignOrchestrationItem[] = [
  {
    id: 'orch-1',
    journeyTitle: 'VIP Tier Welcome & 500 Points Drip Journey',
    enrolledAudienceCount: 1450,
    activeStepsCount: 4,
    completionRatePct: 78.4,
    totalAttributedRevenueUsd: 84000.0,
    orchestrationStatus: 'active',
  },
  {
    id: 'orch-2',
    journeyTitle: 'Dormant Account 60-Day Automated Win-Back Journey',
    enrolledAudienceCount: 890,
    activeStepsCount: 3,
    completionRatePct: 52.0,
    totalAttributedRevenueUsd: 42000.0,
    orchestrationStatus: 'active',
  },
];

export class OmnichannelCampaignOrchestratorService {
  getAll(): CampaignOrchestrationItem[] {
    return storageService.getItem<CampaignOrchestrationItem[]>(STORAGE_KEY, INITIAL_ORCHESTRATIONS);
  }
}

export const omnichannelCampaignOrchestratorService = new OmnichannelCampaignOrchestratorService();
