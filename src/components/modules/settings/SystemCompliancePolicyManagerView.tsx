import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { systemCompliancePolicyManagerService, CompliancePolicyItem } from '../../../services/systemCompliancePolicyManagerService';
import { ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

export const SystemCompliancePolicyManagerView: React.FC = () => {
  const policies = useMemo(() => systemCompliancePolicyManagerService.getAll(), []);

  const columns = [
    {
      key: 'policyTitle',
      header: 'Compliance Policy Title',
      sortable: true,
      cell: (row: CompliancePolicyItem) => <span className="font-bold text-slate-900 dark:text-white">{row.policyTitle}</span>,
    },
    {
      key: 'regulatoryStandard',
      header: 'Standard Framework',
      cell: (row: CompliancePolicyItem) => <Badge variant="primary" size="sm">{row.regulatoryStandard}</Badge>,
    },
    {
      key: 'lastAuditDate',
      header: 'Last Audit Date',
      align: 'center' as const,
      cell: (row: CompliancePolicyItem) => <span className="font-mono text-xs text-slate-500">{row.lastAuditDate}</span>,
    },
    {
      key: 'complianceStatus',
      header: 'Compliance Status',
      align: 'right' as const,
      cell: (row: CompliancePolicyItem) => (
        <Badge variant={row.complianceStatus === 'compliant' ? 'success' : 'warning'} size="sm">
          {row.complianceStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Regulatory Compliance & Legal Audit Standard Registry"
        subtitle="Audit compliance policies for GDPR, CCPA, PCI-DSS, SOC2, and legal data privacy frameworks."
      />

      <Card title="Compliance Standard Policies Table">
        <Table columns={columns} data={policies} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
