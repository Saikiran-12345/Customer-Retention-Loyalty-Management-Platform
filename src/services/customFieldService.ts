/**
 * Custom Attributes & Customer Profile Meta Fields Management Service
 */

import { storageService } from './storageService';

export interface CustomFieldDefinition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  fieldType: 'text' | 'number' | 'select' | 'boolean' | 'date';
  options?: string[];
  isRequired: boolean;
  isFilterable: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_custom_fields';

export const INITIAL_CUSTOM_FIELDS: CustomFieldDefinition[] = [
  {
    id: 'cf-1',
    fieldKey: 'industrySector',
    fieldLabel: 'Industry Sector',
    fieldType: 'select',
    options: ['Retail', 'Technology', 'Healthcare', 'Financial Services', 'Education'],
    isRequired: false,
    isFilterable: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'cf-2',
    fieldKey: 'assignedAccountManager',
    fieldLabel: 'Assigned Account Manager',
    fieldType: 'text',
    isRequired: false,
    isFilterable: true,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomFieldService {
  getAll(): CustomFieldDefinition[] {
    return storageService.getItem<CustomFieldDefinition[]>(STORAGE_KEY, INITIAL_CUSTOM_FIELDS);
  }

  createField(field: Omit<CustomFieldDefinition, 'id' | 'createdAt'>): CustomFieldDefinition {
    const list = this.getAll();
    const newField: CustomFieldDefinition = {
      ...field,
      id: `cf-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(newField);
    storageService.setItem(STORAGE_KEY, list);
    return newField;
  }
}

export const customFieldService = new CustomFieldService();
