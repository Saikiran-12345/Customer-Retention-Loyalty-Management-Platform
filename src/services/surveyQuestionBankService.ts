/**
 * Customer Survey Question Bank & Quiz Configurator Service
 */

import { storageService } from './storageService';

export interface SurveyQuestionBankItem {
  id: string;
  questionText: string;
  responseType: 'nps_rating' | 'star_rating' | 'multiple_choice' | 'free_text';
  categoryTag: 'onboarding' | 'csat' | 'product_feedback' | 'churn_exit';
  isRequired: boolean;
  isActive: boolean;
}

const STORAGE_KEY = 'crm_survey_question_bank';

export const INITIAL_QUESTION_BANK: SurveyQuestionBankItem[] = [
  {
    id: 'q-101',
    questionText: 'How likely are you to recommend our store to a friend or colleague?',
    responseType: 'nps_rating',
    categoryTag: 'csat',
    isRequired: true,
    isActive: true,
  },
  {
    id: 'q-102',
    questionText: 'How satisfied were you with the delivery speed of your order?',
    responseType: 'star_rating',
    categoryTag: 'csat',
    isRequired: true,
    isActive: true,
  },
  {
    id: 'q-103',
    questionText: 'What is the primary reason for closing your membership account?',
    responseType: 'multiple_choice',
    categoryTag: 'churn_exit',
    isRequired: false,
    isActive: true,
  },
];

export class SurveyQuestionBankService {
  getAll(): SurveyQuestionBankItem[] {
    return storageService.getItem<SurveyQuestionBankItem[]>(STORAGE_KEY, INITIAL_QUESTION_BANK);
  }

  createQuestion(q: Omit<SurveyQuestionBankItem, 'id'>): SurveyQuestionBankItem {
    const list = this.getAll();
    const item: SurveyQuestionBankItem = {
      ...q,
      id: `q-${Date.now()}`,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const surveyQuestionBankService = new SurveyQuestionBankService();
