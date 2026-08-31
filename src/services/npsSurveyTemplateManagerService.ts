/**
 * Customer NPS & CSAT Survey Email Template Service
 */

import { storageService } from './storageService';

export interface NpsSurveyTemplate {
  id: string;
  templateTitle: string;
  surveyType: 'nps_email' | 'csat_post_order' | 'churn_exit_survey';
  headerHeadline: string;
  questionPromptText: string;
  responseRatePct: number;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_nps_templates';

export const INITIAL_NPS_TEMPLATES: NpsSurveyTemplate[] = [
  {
    id: 'nps-tmpl-1',
    templateTitle: 'Post-Purchase 7-Day CSAT Satisfaction Email',
    surveyType: 'csat_post_order',
    headerHeadline: 'How was your recent order experience?',
    questionPromptText: 'Please rate your satisfaction with your recent order on a scale of 1 to 5 stars.',
    responseRatePct: 34.2,
    isActive: true,
  },
  {
    id: 'nps-tmpl-2',
    templateTitle: 'Quarterly VIP Member NPS Loyalty Survey',
    surveyType: 'nps_email',
    headerHeadline: 'We value your opinion as a VIP Member!',
    questionPromptText: 'How likely are you to recommend our loyalty program to a friend or colleague?',
    responseRatePct: 48.6,
    isActive: true,
  },
];

export class NpsSurveyTemplateManagerService {
  getAll(): NpsSurveyTemplate[] {
    return storageService.getItem<NpsSurveyTemplate[]>(STORAGE_KEY, INITIAL_NPS_TEMPLATES);
  }

  createTemplate(t: Omit<NpsSurveyTemplate, 'id' | 'responseRatePct'>): NpsSurveyTemplate {
    const list = this.getAll();
    const item: NpsSurveyTemplate = {
      ...t,
      id: `nps-tmpl-${Date.now()}`,
      responseRatePct: 0,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const npsSurveyTemplateManagerService = new NpsSurveyTemplateManagerService();
