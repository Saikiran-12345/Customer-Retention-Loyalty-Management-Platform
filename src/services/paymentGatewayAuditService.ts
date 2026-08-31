/**
 * Payment Gateway Settlement & Fraud Risk Audit Service
 */

import { storageService } from './storageService';

export interface PaymentGatewayAuditRecord {
  id: string;
  transactionRef: string;
  customerName: string;
  paymentProcessor: 'stripe' | 'braintree' | 'adyen' | 'paypal';
  amountUsd: number;
  riskScore: number;
  verificationStatus: 'passed_3ds' | 'manual_review' | 'declined';
  processedAt: string;
}

const STORAGE_KEY = 'crm_payment_audits';

export const INITIAL_PAYMENT_AUDITS: PaymentGatewayAuditRecord[] = [
  {
    id: 'pay-aud-1',
    transactionRef: 'txn_991823719823',
    customerName: 'Sarah Jenkins',
    paymentProcessor: 'stripe',
    amountUsd: 145.0,
    riskScore: 12,
    verificationStatus: 'passed_3ds',
    processedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'pay-aud-2',
    transactionRef: 'txn_881723182371',
    customerName: 'Michael Chen',
    paymentProcessor: 'paypal',
    amountUsd: 210.0,
    riskScore: 45,
    verificationStatus: 'manual_review',
    processedAt: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
  },
];

export class PaymentGatewayAuditService {
  getAll(): PaymentGatewayAuditRecord[] {
    return storageService.getItem<PaymentGatewayAuditRecord[]>(STORAGE_KEY, INITIAL_PAYMENT_AUDITS);
  }
}

export const paymentGatewayAuditService = new PaymentGatewayAuditService();
