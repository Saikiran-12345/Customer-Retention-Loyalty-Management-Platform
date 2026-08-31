/**
 * Data Schema Integrity & Validation Engine for System Import / Export JSON Payloads
 */

import { Customer, PurchaseRecord, Reward } from '../types';

export interface DataValidationReport {
  isValid: boolean;
  totalCustomersChecked: number;
  totalOrdersChecked: number;
  totalRewardsChecked: number;
  errors: string[];
  warnings: string[];
}

/**
 * Inspects imported JSON data for schema completeness and integrity errors
 */
export function validateImportedJsonPayload(payload: any): DataValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!payload || typeof payload !== 'object') {
    return {
      isValid: false,
      totalCustomersChecked: 0,
      totalOrdersChecked: 0,
      totalRewardsChecked: 0,
      errors: ['Payload is not a valid JSON object'],
      warnings: [],
    };
  }

  let totalCustomersChecked = 0;
  let totalOrdersChecked = 0;
  let totalRewardsChecked = 0;

  // 1. Validate Customers Array
  if (Array.isArray(payload.customers)) {
    totalCustomersChecked = payload.customers.length;
    payload.customers.forEach((c: any, idx: number) => {
      if (!c.id) errors.push(`Customer at index ${idx} is missing required field 'id'`);
      if (!c.firstName || !c.lastName) errors.push(`Customer at index ${idx} is missing name properties`);
      if (!c.email || !c.email.includes('@')) errors.push(`Customer ${c.id || idx} has an invalid email address`);
      if (typeof c.totalSpend !== 'number') warnings.push(`Customer ${c.id || idx} totalSpend is not a number`);
    });
  } else {
    warnings.push('JSON payload does not contain a "customers" array');
  }

  // 2. Validate Purchases Array
  if (Array.isArray(payload.purchases)) {
    totalOrdersChecked = payload.purchases.length;
    payload.purchases.forEach((p: any, idx: number) => {
      if (!p.id || !p.orderNumber) errors.push(`Purchase record at index ${idx} missing order identifier`);
      if (typeof p.totalAmount !== 'number') errors.push(`Order ${p.orderNumber || idx} totalAmount is missing or invalid`);
    });
  }

  // 3. Validate Rewards Array
  if (Array.isArray(payload.rewards)) {
    totalRewardsChecked = payload.rewards.length;
    payload.rewards.forEach((r: any, idx: number) => {
      if (!r.id || !r.title) errors.push(`Reward at index ${idx} missing title`);
      if (typeof r.pointsRequired !== 'number') errors.push(`Reward ${r.title || idx} pointsRequired is invalid`);
    });
  }

  return {
    isValid: errors.length === 0,
    totalCustomersChecked,
    totalOrdersChecked,
    totalRewardsChecked,
    errors,
    warnings,
  };
}
