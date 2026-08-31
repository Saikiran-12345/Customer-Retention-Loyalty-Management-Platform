/**
 * Omnichannel Email, SMS, & Push Campaign Message Templates Service
 */

import { storageService } from './storageService';

export interface OmnichannelTemplate {
  id: string;
  templateName: string;
  channel: 'email' | 'sms' | 'push' | 'whatsapp';
  subjectOrHeader: string;
  bodyContent: string;
  placeholderTags: string[];
  totalDispatches: number;
  openRatePct: number;
  clickRatePct: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_omnichannel_templates';

export const INITIAL_OMNICHANNEL_TEMPLATES: OmnichannelTemplate[] = [
  {
    id: 'omni-1',
    templateName: 'VIP Tier Upgrade Congratulations Email',
    channel: 'email',
    subjectOrHeader: '🎉 Welcome to {{tier_name}} Tier Benefits!',
    bodyContent: 'Hi {{first_name}}, congratulations on reaching {{tier_name}} status! Your 1.5x point multiplier is now active.',
    placeholderTags: ['{{first_name}}', '{{tier_name}}', '{{points_balance}}'],
    totalDispatches: 450,
    openRatePct: 68.4,
    clickRatePct: 24.1,
    isActive: true,
  },
  {
    id: 'omni-2',
    templateName: '30-Day Points Expiry Warning SMS',
    channel: 'sms',
    subjectOrHeader: 'Urgent Points Expiry Alert',
    bodyContent: 'Hi {{first_name}}, {{expiring_points}} pts will expire in 30 days. Redeem now for $15 store credit: {{link}}',
    placeholderTags: ['{{first_name}}', '{{expiring_points}}', '{{link}}'],
    totalDispatches: 280,
    openRatePct: 94.2,
    clickRatePct: 31.8,
    isActive: true,
  },
];

export class OmnichannelCampaignTemplateService {
  getAll(): OmnichannelTemplate[] {
    return storageService.getItem<OmnichannelTemplate[]>(STORAGE_KEY, INITIAL_OMNICHANNEL_TEMPLATES);
  }

  createTemplate(template: Omit<OmnichannelTemplate, 'id' | 'totalDispatches' | 'openRatePct' | 'clickRatePct'>): OmnichannelTemplate {
    const list = this.getAll();
    const item: OmnichannelTemplate = {
      ...template,
      id: `omni-${Date.now()}`,
      totalDispatches: 0,
      openRatePct: 0,
      clickRatePct: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const omnichannelCampaignTemplateService = new OmnichannelCampaignTemplateService();
