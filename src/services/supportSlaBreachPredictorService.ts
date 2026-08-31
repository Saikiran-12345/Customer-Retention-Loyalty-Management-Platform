/**
 * Support Ticket SLA Breach Predictive Warning Service
 */

import { storageService } from './storageService';

export interface SlaBreachRiskItem {
  id: string;
  ticketId: string;
  customerName: string;
  customerTier: string;
  openMinutes: number;
  maxSlaMinutesAllowed: number;
  breachRiskProbabilityPct: number;
  recommendedEscalationAgent: string;
}

const STORAGE_KEY = 'crm_sla_breach_risks';

export const INITIAL_BREACH_RISKS: SlaBreachRiskItem[] = [
  {
    id: 'brch-1',
    ticketId: 'TKT-9912',
    customerName: 'Elena Rostova',
    customerTier: 'Diamond',
    openMinutes: 45,
    maxSlaMinutesAllowed: 60,
    breachRiskProbabilityPct: 88.5,
    recommendedEscalationAgent: 'VIP Desk Manager (Jordan)',
  },
  {
    id: 'brch-2',
    ticketId: 'TKT-8812',
    customerName: 'Michael Chen',
    customerTier: 'Gold',
    openMinutes: 190,
    maxSlaMinutesAllowed: 240,
    breachRiskProbabilityPct: 74.0,
    recommendedEscalationAgent: 'Senior Tech Lead (Alex)',
  },
];

export class SupportSlaBreachPredictorService {
  getAll(): SlaBreachRiskItem[] {
    return storageService.getItem<SlaBreachRiskItem[]>(STORAGE_KEY, INITIAL_BREACH_RISKS);
  }
}

export const supportSlaBreachPredictorService = new SupportSlaBreachPredictorService();
