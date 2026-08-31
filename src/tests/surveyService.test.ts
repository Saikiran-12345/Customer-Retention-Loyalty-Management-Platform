import { describe, it, expect, beforeEach } from 'vitest';
import { surveyService } from '../services/surveyService';

describe('Survey Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches default survey templates', () => {
    const templates = surveyService.getAll();
    expect(templates.length).toBeGreaterThan(0);
  });

  it('creates new survey questionnaire template', () => {
    const template = surveyService.createTemplate({
      title: 'Annual Loyalty Review',
      description: 'Annual survey',
      triggerType: 'annual_review',
      isActive: true,
      questions: [
        { id: 'q1', type: 'rating_5', prompt: 'Rate loyalty rewards selection', required: true },
      ],
    });

    expect(template.id).toBeDefined();
    expect(template.questions.length).toBe(1);
  });
});
