import { describe, it, expect, beforeEach } from 'vitest';
import { customFieldService } from '../services/customFieldService';

describe('Custom Field Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded custom field definitions', () => {
    const list = customFieldService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates new custom field definition', () => {
    const field = customFieldService.createField({
      fieldLabel: 'Company Size',
      fieldKey: 'companySize',
      fieldType: 'text',
      isRequired: false,
      isFilterable: true,
    });

    expect(field.id).toBeDefined();
    expect(field.fieldKey).toBe('companySize');
  });
});
