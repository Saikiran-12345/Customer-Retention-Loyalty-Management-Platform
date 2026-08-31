import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customerHighMarginRecoveryService, HighMarginAccount } from '../../../services/customerHighMarginRecoveryService';
import { formatCurrency } from '../../../utils/formatters';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, DollarSign, UserCheck } from 'lucide-react';

export const CustomerHighMarginRecoveryView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const accounts = useMemo(() => customerHighMarginRecoveryService.getAll(), [refreshTrigger]);

  const handleUpdate = (id: string, name: string) => {
    customerHighMarginRecoveryService.updateStatus(id, 'recovered');
    addToast('success', 'Account Recovered', `Marked ${name} as successfully retained!`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'High-Margin Account',
      sortable: true,
      cell: (row: HighMarginAccount) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">Assigned: {row.assignedExecutive}</span>
        </div>
      ),
    },
    {
      key: 'lifetimeGrossMarginValue',
      header: 'Gross Margin At Risk',
      align: 'right' as const,
      cell: (row: HighMarginAccount) => (
        <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.lifetimeGrossMarginValue)}</span>
      ),
    },
    {
      key: 'churnRiskScore',
      header: 'Churn Risk Index',
      align: 'center' as const,
      cell: (row: HighMarginAccount) => <span className="font-bold font-mono text-rose-600">{row.churnRiskScore} / 100</span>,
    },
    {
      key: 'recoveryOfferStatus',
      header: 'Recovery Workflow Status',
      align: 'right' as const,
      cell: (row: HighMarginAccount) =>
        row.recoveryOfferStatus === 'recovered' ? (
          <Badge variant="success" size="sm">
            RECOVERED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleUpdate(row.id, row.customerName)}>
            Mark Recovered
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="High-Margin At-Risk Account Recovery & Executive Escalations"
        subtitle="Prioritize high-LTV gross margin accounts at risk of churn with white-glove executive retention outreach."
      />

      <Card title="High-Margin Account Recovery Audit Table">
        <Table columns={columns} data={accounts} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
