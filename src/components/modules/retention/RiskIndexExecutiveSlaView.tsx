import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { riskIndexExecutiveSlaService, ExecutiveSlaItem } from '../../../services/riskIndexExecutiveSlaService';
import { formatCurrency } from '../../../utils/formatters';
import { ShieldAlert, UserCheck, Clock } from 'lucide-react';

export const RiskIndexExecutiveSlaView: React.FC = () => {
  const items = useMemo(() => riskIndexExecutiveSlaService.getAll(), []);

  const columns = [
    {
      key: 'accountName',
      header: 'Escalated High-Value Account',
      sortable: true,
      cell: (row: ExecutiveSlaItem) => <span className="font-bold text-slate-900 dark:text-white">{row.accountName}</span>,
    },
    {
      key: 'grossMarginAtRiskUsd',
      header: 'Gross Margin At Risk',
      align: 'right' as const,
      cell: (row: ExecutiveSlaItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.grossMarginAtRiskUsd)}</span>,
    },
    {
      key: 'assignedExecutive',
      header: 'Assigned Executive',
      cell: (row: ExecutiveSlaItem) => <span className="font-mono text-xs text-indigo-600 font-bold">{row.assignedExecutive}</span>,
    },
    {
      key: 'escalationOpenHours',
      header: 'Open SLA Duration',
      align: 'center' as const,
      cell: (row: ExecutiveSlaItem) => <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{row.escalationOpenHours} / {row.maxSlaAllowedHours} hrs</span>,
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right' as const,
      cell: (row: ExecutiveSlaItem) => (
        <Badge variant="success" size="sm">
          WITHIN SLA
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="High-Value Account Churn Executive Outreach SLA Monitor"
        subtitle="Track open resolution hours for executive VIP retention escalations."
      />

      <Card title="Executive Escalation SLA Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
