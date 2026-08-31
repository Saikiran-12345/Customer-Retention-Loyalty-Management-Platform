import { describe, it, expect, beforeEach } from 'vitest';
import { surveyResponseService } from '../services/surveyResponseService';

describe('Survey Response Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded survey response records', () => {
    const list = surveyResponseService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('records new survey response submission', () => {
    const res = surveyResponseService.recordResponse(
      'srv-101',
      'Post-Purchase CSAT Survey',
      'cust-101',
      'Alex Morgan',
      5,
      10,
      'Excellent experience!'
    );

    expect(res.id).toBeDefined();
    expect(res.ratingScore).toBe(5);
  });
});
