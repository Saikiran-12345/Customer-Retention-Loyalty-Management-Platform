/**
 * CSAT and NPS Survey Management Service
 */

import { storageService } from './storageService';

export interface SurveyQuestion {
  id: string;
  type: 'rating_5' | 'nps_10' | 'text' | 'choice';
  prompt: string;
  options?: string[];
  required: boolean;
}

export interface SurveyTemplate {
  id: string;
  title: string;
  description: string;
  triggerType: 'post_purchase' | 'reward_redemption' | 'annual_review' | 'manual';
  questions: SurveyQuestion[];
  isActive: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_surveys';

export class SurveyService {
  getAll(): SurveyTemplate[] {
    return storageService.getItem<SurveyTemplate[]>(STORAGE_KEY, [
      {
        id: 'srv-1',
        title: 'Post-Purchase CSAT Survey',
        description: 'Automated survey sent after order delivery completion.',
        triggerType: 'post_purchase',
        isActive: true,
        createdAt: '2024-01-10T00:00:00Z',
        questions: [
          { id: 'q1', type: 'rating_5', prompt: 'How satisfied were you with your purchase experience?', required: true },
          { id: 'q2', type: 'nps_10', prompt: 'How likely are you to recommend our loyalty store to a friend?', required: true },
          { id: 'q3', type: 'text', prompt: 'Do you have any comments or suggestions for improvement?', required: false },
        ],
      },
      {
        id: 'srv-2',
        title: 'Loyalty Rewards Program Feedback',
        description: 'Survey inquiring about reward selection and point earning rates.',
        triggerType: 'reward_redemption',
        isActive: true,
        createdAt: '2024-02-01T00:00:00Z',
        questions: [
          { id: 'q1', type: 'rating_5', prompt: 'How easy was it to redeem your points for a reward?', required: true },
          { id: 'q2', type: 'choice', prompt: 'Which new reward items would you like to see added?', options: ['Gift Cards', 'Free Tech Gadgets', 'Store Discounts', 'Event VIP Tickets'], required: true },
        ],
      },
    ]);
  }

  createTemplate(template: Omit<SurveyTemplate, 'id' | 'createdAt'>): SurveyTemplate {
    const templates = this.getAll();
    const newTemplate: SurveyTemplate = {
      ...template,
      id: `srv-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    templates.unshift(newTemplate);
    storageService.setItem(STORAGE_KEY, templates);
    return newTemplate;
  }
}

export const surveyService = new SurveyService();
