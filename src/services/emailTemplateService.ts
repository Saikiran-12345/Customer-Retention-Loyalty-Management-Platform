/**
 * Automated Email & Communication Template Management Service
 */

import { storageService } from './storageService';

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  bodyHtml: string;
  category: 'welcome' | 'win_back' | 'points_expiration' | 'tier_upgrade' | 'csat_survey';
  isActive: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'crm_email_templates';

export const INITIAL_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'tpl-1',
    name: '15% Off Win-Back Re-engagement Email',
    subject: 'We miss you! Here is 15% off your next purchase',
    bodyHtml: '<p>Hi {{firstName}}, we noticed you haven\'t ordered recently. Use voucher <strong>WINBACK15</strong> at checkout!</p>',
    category: 'win_back',
    isActive: true,
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'tpl-2',
    name: 'Loyalty Tier Upgrade Notification',
    subject: 'Congratulations! You unlocked {{newTier}} Tier Perks!',
    bodyHtml: '<h2>Welcome to {{newTier}} Tier!</h2><p>Enjoy higher point multipliers and free express shipping on all orders.</p>',
    category: 'tier_upgrade',
    isActive: true,
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class EmailTemplateService {
  getAll(): EmailTemplate[] {
    return storageService.getItem<EmailTemplate[]>(STORAGE_KEY, INITIAL_EMAIL_TEMPLATES);
  }

  createTemplate(template: Omit<EmailTemplate, 'id' | 'updatedAt'>): EmailTemplate {
    const list = this.getAll();
    const newTemplate: EmailTemplate = {
      ...template,
      id: `tpl-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };

    list.unshift(newTemplate);
    storageService.setItem(STORAGE_KEY, list);
    return newTemplate;
  }
}

export const emailTemplateService = new EmailTemplateService();
