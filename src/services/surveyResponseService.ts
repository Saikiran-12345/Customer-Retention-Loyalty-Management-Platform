/**
 * Customer Survey Response Audit Service
 */

import { storageService } from './storageService';

export interface CustomerSurveyResponseRecord {
  id: string;
  surveyId: string;
  surveyTitle: string;
  customerId: string;
  customerName: string;
  ratingScore: number;
  npsScore: number;
  comments: string;
  submittedAt: string;
}

const STORAGE_KEY = 'crm_survey_responses';

export const INITIAL_RESPONSES: CustomerSurveyResponseRecord[] = [
  {
    id: 'res-1',
    surveyId: 'srv-1',
    surveyTitle: 'Post-Purchase CSAT Survey',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    ratingScore: 5,
    npsScore: 10,
    comments: 'Super fast delivery and fantastic loyalty double points perk!',
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'res-2',
    surveyId: 'srv-1',
    surveyTitle: 'Post-Purchase CSAT Survey',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    ratingScore: 4,
    npsScore: 8,
    comments: 'Great product selection, but wish store credit applied automatically.',
    submittedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SurveyResponseService {
  getAll(): CustomerSurveyResponseRecord[] {
    return storageService.getItem<CustomerSurveyResponseRecord[]>(STORAGE_KEY, INITIAL_RESPONSES);
  }

  recordResponse(
    surveyId: string,
    surveyTitle: string,
    customerId: string,
    customerName: string,
    ratingScore: number,
    npsScore: number,
    comments: string
  ): CustomerSurveyResponseRecord {
    const list = this.getAll();
    const record: CustomerSurveyResponseRecord = {
      id: `res-${Date.now()}`,
      surveyId,
      surveyTitle,
      customerId,
      customerName,
      ratingScore,
      npsScore,
      comments,
      submittedAt: new Date().toISOString(),
    };

    list.unshift(record);
    storageService.setItem(STORAGE_KEY, list);
    return record;
  }
}

export const surveyResponseService = new SurveyResponseService();
