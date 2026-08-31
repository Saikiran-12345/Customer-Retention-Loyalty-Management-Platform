/**
 * Net Promoter Score (NPS) Detractor Recovery Playbook Service
 */

import { storageService } from './storageService';

export interface NpsPlaybookRule {
  id: string;
  npsRange: 'Detractor (0-6)' | 'Passive (7-8)' | 'Promoter (9-10)';
  playbookTitle: string;
  autoAction: 'assign_ticket' | 'send_apology_gift' | 'invite_review';
  incentivePoints: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_nps_playbooks';

export const INITIAL_NPS_PLAYBOOKS: NpsPlaybookRule[] = [
  {
    id: 'nps-pb-1',
    npsRange: 'Detractor (0-6)',
    playbookTitle: 'Urgent Detractor Escalation & $20 Apology Credit',
    autoAction: 'send_apology_gift',
    incentivePoints: 300,
    isActive: true,
  },
  {
    id: 'nps-pb-2',
    npsRange: 'Promoter (9-10)',
    playbookTitle: 'Promoter Review Referral Invite & 200 Bonus Pts',
    autoAction: 'invite_review',
    incentivePoints: 200,
    isActive: true,
  },
];

export class NpsRecoveryPlaybookService {
  getAll(): NpsPlaybookRule[] {
    return storageService.getItem<NpsPlaybookRule[]>(STORAGE_KEY, INITIAL_NPS_PLAYBOOKS);
  }
}

export const npsRecoveryPlaybookService = new NpsRecoveryPlaybookService();
