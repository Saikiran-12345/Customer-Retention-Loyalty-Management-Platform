/**
 * Churn Mitigation Interventions & Retention Playbook Service
 */

import { storageService } from './storageService';

export interface ChurnPlaybookAction {
  id: string;
  triggerRiskLevel: 'High Risk' | 'Medium Risk' | 'Low Risk';
  actionTitle: string;
  channel: 'email' | 'sms' | 'push' | 'agent_call';
  incentiveOffer: string;
  autoDispatch: boolean;
  successRatePercentage: number;
}

const STORAGE_KEY = 'crm_churn_playbooks';

export const INITIAL_PLAYBOOKS: ChurnPlaybookAction[] = [
  {
    id: 'pb-1',
    triggerRiskLevel: 'High Risk',
    actionTitle: 'Personalized Win-Back $20 Gift Card & Support Call',
    channel: 'agent_call',
    incentiveOffer: '$20 Store Credit Voucher',
    autoDispatch: false,
    successRatePercentage: 42,
  },
  {
    id: 'pb-2',
    triggerRiskLevel: 'Medium Risk',
    actionTitle: '15% Off Next Purchase Email Digest',
    channel: 'email',
    incentiveOffer: '15% Discount Code (WINBACK15)',
    autoDispatch: true,
    successRatePercentage: 28,
  },
  {
    id: 'pb-3',
    triggerRiskLevel: 'Low Risk',
    actionTitle: 'Double Points Weekend Promo Push Notification',
    channel: 'push',
    incentiveOffer: '2x Loyalty Points Multiplier',
    autoDispatch: true,
    successRatePercentage: 18,
  },
];

export class ChurnPreventionService {
  getAll(): ChurnPlaybookAction[] {
    return storageService.getItem<ChurnPlaybookAction[]>(STORAGE_KEY, INITIAL_PLAYBOOKS);
  }

  addPlaybook(data: Omit<ChurnPlaybookAction, 'id'>): ChurnPlaybookAction {
    const list = this.getAll();
    const item: ChurnPlaybookAction = {
      ...data,
      id: `pb-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const churnPreventionService = new ChurnPreventionService();
