import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customerService } from '../../../services/customerService';
import { customerRiskModelService } from '../../../services/customerRiskModelService';
import { ChurnPredictionModel } from '../../../utils/churnPredictionEngine';
import { ShieldAlert, AlertTriangle, Send } from 'lucide-react';
import { useNotifications } from '../../../hooks';

export const CustomerRiskPredictionView: React.FC = () => {
  const { addToast } = useNotifications();
  const customers = useMemo(() => customerService.getAll(), []);
  const predictions = useMemo(() => customerRiskModelService.getHighRiskCustomers(customers), [customers]);

  const handleSendWinback = (customerName: string) => {
    addToast('success', 'Win-Back Triggered', `Sent 15% win-back discount voucher email to ${customerName}.`);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: ChurnPredictionModel) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.email}</span>
        </div>
      ),
    },
    {
      key: 'churnProbability',
      header: 'Churn Probability',
      align: 'center' as const,
      cell: (row: ChurnPredictionModel) => (
        <span className="font-extrabold font-mono text-rose-600 text-sm">
          {Math.round(row.churnProbability * 100)}%
        </span>
      ),
    },
    {
      key: 'riskSeverity',
      header: 'Risk Level',
      cell: (row: ChurnPredictionModel) => (
        <Badge variant={row.riskSeverity === 'critical' ? 'danger' : 'warning'} size="sm">
          {row.riskSeverity.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'primaryRiskReason',
      header: 'Primary Churn Driver',
      cell: (row: ChurnPredictionModel) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.primaryRiskReason}</span>,
    },
    {
      key: 'actions',
      header: 'Mitigation Action',
      align: 'right' as const,
      cell: (row: ChurnPredictionModel) => (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Send className="w-3.5 h-3.5" />}
          onClick={() => handleSendWinback(row.customerName)}
        >
          Send Offer
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Churn Risk Assessment Matrix"
        subtitle="Identify accounts displaying critical risk indicators and execute automated win-back mitigation strategies."
      />
      <Card title="High & Critical Churn Risk Accounts Audit">
        <Table columns={columns} data={predictions} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
