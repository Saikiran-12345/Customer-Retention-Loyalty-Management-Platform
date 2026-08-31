/**
 * Saved Report Query & Analytics Template Configurator Service
 */

import { storageService } from './storageService';

export interface SavedReportTemplate {
  id: string;
  reportName: string;
  description: string;
  category: 'retention' | 'loyalty' | 'revenue' | 'csat' | 'churn';
  selectedColumns: string[];
  filterCriteria: Record<string, any>;
  isScheduled: boolean;
  scheduleFrequency?: 'daily' | 'weekly' | 'monthly';
  createdAt: string;
}

const STORAGE_KEY = 'crm_saved_report_templates';

export const INITIAL_REPORT_TEMPLATES: SavedReportTemplate[] = [
  {
    id: 'rpt-tpl-1',
    reportName: 'Monthly VIP Customer Spend & Points Summary',
    description: 'Gold, Platinum, and Diamond tier spend totals and active point balances.',
    category: 'loyalty',
    selectedColumns: ['customerCode', 'firstName', 'lastName', 'loyaltyTier', 'totalSpend', 'loyaltyPoints'],
    filterCriteria: { minSpend: 1000 },
    isScheduled: true,
    scheduleFrequency: 'monthly',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rpt-tpl-2',
    reportName: 'Weekly High Churn Risk Accounts Digest',
    description: 'Accounts with churn risk scores exceeding 60 and inactivity over 45 days.',
    category: 'churn',
    selectedColumns: ['customerCode', 'firstName', 'lastName', 'email', 'churnRiskScore', 'lastPurchaseDate'],
    filterCriteria: { minChurnRisk: 60 },
    isScheduled: true,
    scheduleFrequency: 'weekly',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SavedReportTemplateService {
  getAll(): SavedReportTemplate[] {
    return storageService.getItem<SavedReportTemplate[]>(STORAGE_KEY, INITIAL_REPORT_TEMPLATES);
  }

  createReportTemplate(data: Omit<SavedReportTemplate, 'id' | 'createdAt'>): SavedReportTemplate {
    const list = this.getAll();
    const tpl: SavedReportTemplate = {
      ...data,
      id: `rpt-tpl-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(tpl);
    storageService.setItem(STORAGE_KEY, list);
    return tpl;
  }
}

export const savedReportTemplateService = new SavedReportTemplateService();
