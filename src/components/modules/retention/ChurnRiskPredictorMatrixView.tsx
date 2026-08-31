import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnRiskPredictorMatrixService, ChurnPredictorMatrixItem } from '../../../services/churnRiskPredictorMatrixService';
import { ShieldAlert, Cpu, AlertTriangle } from 'lucide-react';

export const ChurnRiskPredictorMatrixView: React.FC = () => {
  const items = useMemo(() => churnRiskPredictorMatrixService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ChurnPredictorMatrixItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'churnRiskScore',
      header: 'Predicted Churn Risk',
      align: 'center' as const,
      cell: (row: ChurnPredictorMatrixItem) => (
        <span className="font-bold font-mono text-rose-600 text-base">{row.churnRiskScore} / 100</span>
      ),
    },
    {
      key: 'primaryRiskDriver',
      header: 'Primary Churn Driver',
      cell: (row: ChurnPredictorMatrixItem) => <Badge variant="danger" size="sm">{row.primaryRiskDriver}</Badge>,
    },
    {
      key: 'recommendedPlaybook',
      header: 'Recommended Playbook',
      cell: (row: ChurnPredictorMatrixItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.recommendedPlaybook}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Customer Churn Risk Index & Mitigation Matrix"
        subtitle="Predict customer churn risk scores based on multi-factor signals (NPS ratings, inactivity, cart abandonment)."
      />

      <Card title="Churn Risk Predictor Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
