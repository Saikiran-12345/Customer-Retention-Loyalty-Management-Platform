/**
 * Campaign Audience Conversion Funnel Audit Service
 */

import { storageService } from './storageService';

export interface FunnelAuditStage {
  id: string;
  campaignTitle: string;
  impressionsCount: number;
  clicksCount: number;
  cartAdditionsCount: number;
  ordersCompletedCount: number;
  overallFunnelConversionPct: number;
}

const STORAGE_KEY = 'crm_funnel_audits';

export const INITIAL_FUNNEL_AUDITS: FunnelAuditStage[] = [
  {
    id: 'fnl-1',
    campaignTitle: 'Spring Clearance VIP 20% Off Campaign',
    impressionsCount: 25000,
    clicksCount: 3200,
    cartAdditionsCount: 890,
    ordersCompletedCount: 420,
    overallFunnelConversionPct: 1.68,
  },
  {
    id: 'fnl-2',
    campaignTitle: 'Win-Back Dormant Account Re-engagement Drip',
    impressionsCount: 12000,
    clicksCount: 1850,
    cartAdditionsCount: 540,
    ordersCompletedCount: 280,
    overallFunnelConversionPct: 2.33,
  },
];

export class CampaignConversionFunnelAuditService {
  getAll(): FunnelAuditStage[] {
    return storageService.getItem<FunnelAuditStage[]>(STORAGE_KEY, INITIAL_FUNNEL_AUDITS);
  }
}

export const campaignConversionFunnelAuditService = new CampaignConversionFunnelAuditService();
