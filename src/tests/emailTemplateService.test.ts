import { describe, it, expect, beforeEach } from 'vitest';
import { emailTemplateService } from '../services/emailTemplateService';

describe('Email Template Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded email templates', () => {
    const list = emailTemplateService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new email template', () => {
    const tpl = emailTemplateService.createTemplate({
      name: 'Welcome Newsletter',
      subject: 'Welcome to LoyaltyHub!',
      bodyHtml: '<p>Welcome!</p>',
      category: 'welcome',
      isActive: true,
    });

    expect(tpl.id).toBeDefined();
    expect(tpl.category).toBe('welcome');
  });
});
