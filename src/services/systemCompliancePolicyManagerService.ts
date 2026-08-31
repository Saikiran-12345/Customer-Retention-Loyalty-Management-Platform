/**
 * Enterprise Legal Compliance Policy & Regulatory Registry Service
 */

import { storageService } from './storageService';

export interface CompliancePolicyItem {
  id: string;
  policyTitle: string;
  regulatoryStandard: 'GDPR' | 'CCPA' | 'HIPAA' | 'SOC2' | 'PCI-DSS';
  complianceStatus: 'compliant' | 'audit_pending' | 'action_required';
  lastAuditDate: string;
  auditorOwner: string;
}

const STORAGE_KEY = 'crm_compliance_policies';

export const INITIAL_COMPLIANCE_POLICIES: CompliancePolicyItem[] = [
  {
    id: 'pol-1',
    policyTitle: 'GDPR EU Customer Data Erasure & Right-to-be-Forgotten',
    regulatoryStandard: 'GDPR',
    complianceStatus: 'compliant',
    lastAuditDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    auditorOwner: 'Legal & Privacy Team (Sarah)',
  },
  {
    id: 'pol-2',
    policyTitle: 'PCI-DSS Payment Gateway Tokenization & Vaulting Compliance',
    regulatoryStandard: 'PCI-DSS',
    complianceStatus: 'compliant',
    lastAuditDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    auditorOwner: 'Security & DevOps (Alex)',
  },
];

export class SystemCompliancePolicyManagerService {
  getAll(): CompliancePolicyItem[] {
    return storageService.getItem<CompliancePolicyItem[]>(STORAGE_KEY, INITIAL_COMPLIANCE_POLICIES);
  }
}

export const systemCompliancePolicyManagerService = new SystemCompliancePolicyManagerService();
