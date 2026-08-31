import { describe, it, expect, beforeEach } from 'vitest';
import { savedReportTemplateService } from '../services/savedReportTemplateService';

describe('Saved Report Template Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded report templates', () => {
    const list = savedReportTemplateService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new saved report template query preset', () => {
    const tpl = savedReportTemplateService.createReportTemplate({
      reportName: 'Daily Churn Alert Digest',
      description: 'Daily churn risk list',
      category: 'churn',
      selectedColumns: ['customerCode', 'firstName', 'email', 'churnRiskScore'],
      filterCriteria: {},
      isScheduled: true,
      scheduleFrequency: 'daily',
    });

    expect(tpl.id).toBeDefined();
    expect(tpl.scheduleFrequency).toBe('daily');
  });
});
