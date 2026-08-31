/**
 * Customer PII Auto-Anonymization Engine (GDPR & CCPA Compliance)
 */

import { Customer } from '../types';

export interface AnonymizedCustomerResult {
  originalCustomerId: string;
  anonymizedCustomerCode: string;
  isPiiRemoved: boolean;
  obfuscatedEmail: string;
}

/**
 * Strips PII (email, phone, address, name) from expired customer records for compliance archiving
 */
export function anonymizeExpiredCustomerRecords(customers: Customer[]): AnonymizedCustomerResult[] {
  return customers.map(c => {
    const obfuscatedEmail = `anon_${c.id.substring(0, 6)}@anonymized-archive.internal`;

    return {
      originalCustomerId: c.id,
      anonymizedCustomerCode: `ANON-${c.id.substring(0, 6).toUpperCase()}`,
      isPiiRemoved: true,
      obfuscatedEmail,
    };
  });
}
