import { describe, it, expect, beforeEach } from 'vitest';
import { csatAnalyticsService } from '../services/csatAnalyticsService';

describe('CSAT Analytics Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('runs sentiment keyword report over customer feedback', () => {
    const report = csatAnalyticsService.getSentimentReport();
    expect(report.totalAnalyzed).toBeGreaterThan(0);
    expect(report.positivePct).toBeGreaterThanOrEqual(0);
  });
});
