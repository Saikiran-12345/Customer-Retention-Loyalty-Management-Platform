import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customerChurnEarlyWarningMatrixService, ChurnEarlyWarningItem } from '../../../services/customerChurnEarlyWarningMatrixService';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, AlertTriangle, CheckCircle2, UserCheck, Activity } from 'lucide-react';

export const CustomerChurnEarlyWarningMatrixView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const items = useMemo(() => customerChurnEarlyWarningMatrixService.getAll(), [refreshTrigger]);

  const handleResolve = (id: string, name: string) => {
    customerChurnEarlyWarningMatrixService.resolveRiskItem(id);
    addToast('success', 'Account Retained', `Marked ${name} as successfully retained!`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ChurnEarlyWarningItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode} ({row.customerTier})</span>
        </div>
      ),
    },
    {
      key: 'churnRiskScore',
      header: 'Churn Risk Index',
      align: 'center' as const,
      cell: (row: ChurnEarlyWarningItem) => (
        <span className={`font-extrabold font-mono text-base ${row.churnRiskScore >= 80 ? 'text-rose-600' : 'text-amber-600'}`}>
          {row.churnRiskScore} / 100
        </span>
      ),
    },
    {
      key: 'primaryRiskTrigger',
      header: 'Primary Churn Driver',
      cell: (row: ChurnEarlyWarningItem) => (
        <Badge variant={row.primaryRiskTrigger === 'detractor_nps' ? 'danger' : 'warning'} size="sm">
          {row.primaryRiskTrigger.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'recommendedPlaybook',
      header: 'Recommended Playbook',
      cell: (row: ChurnEarlyWarningItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.recommendedPlaybook}</span>,
    },
    {
      key: 'escalationStatus',
      header: 'Escalation Action',
      align: 'right' as const,
      cell: (row: ChurnEarlyWarningItem) =>
        row.escalationStatus === 'resolved' ? (
          <Badge variant="success" size="sm">
            RESOLVED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleResolve(row.id, row.customerName)}>
            Mark Retained
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Early Warning Master Matrix & SLA Action Center"
        subtitle="Identify accounts experiencing inactivity spikes, detractor NPS ratings, or open SLA tickets before account churn."
      />

      <Card title="Churn Early Warning Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
