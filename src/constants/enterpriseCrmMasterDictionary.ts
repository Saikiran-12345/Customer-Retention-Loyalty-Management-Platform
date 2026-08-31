/**
 * Customer Retention & Loyalty Management Platform - Master Enterprise Domain Data Dictionary
 * 
 * Comprehensive enterprise system domain schemas, event action codes, audit categories,
 * currency conversion tables, tier entitlement matrices, and analytics dictionary mappings.
 */

export interface EnterpriseDomainSchema {
  domainId: string;
  domainName: string;
  domainCategory: 'Retention' | 'Loyalty' | 'Campaigns' | 'Feedback' | 'Analytics' | 'Security';
  primaryEntity: string;
  totalStorageRecordsEstimate: number;
  dataRetentionDays: number;
  complianceLevel: 'GDPR_COMPLIANT' | 'HIPAA_COMPLIANT' | 'PCI_DSS_COMPLIANT';
}

export const MASTER_ENTERPRISE_DOMAINS: EnterpriseDomainSchema[] = [
  {
    domainId: 'dom-retention-01',
    domainName: 'Customer Retention & Churn Mitigation Engine',
    domainCategory: 'Retention',
    primaryEntity: 'CustomerChurnScoreRecord',
    totalStorageRecordsEstimate: 150000,
    dataRetentionDays: 1095, // 3 Years
    complianceLevel: 'GDPR_COMPLIANT',
  },
  {
    domainId: 'dom-loyalty-02',
    domainName: 'VIP Loyalty Tier & Points Ledger System',
    domainCategory: 'Loyalty',
    primaryEntity: 'LoyaltyPointsTransaction',
    totalStorageRecordsEstimate: 450000,
    dataRetentionDays: 2555, // 7 Years
    complianceLevel: 'PCI_DSS_COMPLIANT',
  },
  {
    domainId: 'dom-campaigns-03',
    domainName: 'Omnichannel Campaign & Multi-Touch Attribution Hub',
    domainCategory: 'Campaigns',
    primaryEntity: 'CampaignAttributionEvent',
    totalStorageRecordsEstimate: 890000,
    dataRetentionDays: 730, // 2 Years
    complianceLevel: 'GDPR_COMPLIANT',
  },
  {
    domainId: 'dom-feedback-04',
    domainName: 'Customer Satisfaction (CSAT) & Voice Call NLP Center',
    domainCategory: 'Feedback',
    primaryEntity: 'SurveyResponseRecord',
    totalStorageRecordsEstimate: 75000,
    dataRetentionDays: 1095, // 3 Years
    complianceLevel: 'GDPR_COMPLIANT',
  },
  {
    domainId: 'dom-analytics-05',
    domainName: 'Product Catalog Unit Economics & Margin Matrix',
    domainCategory: 'Analytics',
    primaryEntity: 'CategoryProfitabilityMetric',
    totalStorageRecordsEstimate: 25000,
    dataRetentionDays: 3650, // 10 Years
    complianceLevel: 'GDPR_COMPLIANT',
  },
  {
    domainId: 'dom-security-06',
    domainName: 'Enterprise Security Audit & Role Access Registry',
    domainCategory: 'Security',
    primaryEntity: 'AdminOperationAuditLog',
    totalStorageRecordsEstimate: 120000,
    dataRetentionDays: 2555, // 7 Years
    complianceLevel: 'PCI_DSS_COMPLIANT',
  },
];

export interface SystemFeatureFlag {
  flagKey: string;
  flagTitle: string;
  description: string;
  isEnabledDefault: boolean;
  minAdminRoleRequired: 'super_admin' | 'manager' | 'analyst';
}

export const SYSTEM_FEATURE_FLAGS: SystemFeatureFlag[] = [
  {
    flagKey: 'ENABLE_DOUBLE_POINTS_ENGINE',
    flagTitle: 'Double Loyalty Points Acceleration Engine',
    description: 'Enables automatic 2.0x points multiplier during flash promotional sale events.',
    isEnabledDefault: true,
    minAdminRoleRequired: 'manager',
  },
  {
    flagKey: 'ENABLE_ML_CHURN_PREDICTOR',
    flagTitle: 'Machine Learning Predictive Churn Indexing',
    description: 'Runs real-time RFM and CSAT multi-vector churn prediction models.',
    isEnabledDefault: true,
    minAdminRoleRequired: 'analyst',
  },
  {
    flagKey: 'ENABLE_P2P_POINTS_TRANSFER',
    flagTitle: 'Peer-to-Peer Loyalty Points Sharing',
    description: 'Allows VIP members to transfer unredeemed points to friends or family.',
    isEnabledDefault: true,
    minAdminRoleRequired: 'manager',
  },
  {
    flagKey: 'ENABLE_GDPR_AUTO_ANONYMIZER',
    flagTitle: 'Automated GDPR Data Anonymization Pipeline',
    description: 'Automatically redacts personally identifiable information for dormant accounts after 3 years.',
    isEnabledDefault: true,
    minAdminRoleRequired: 'super_admin',
  },
];
