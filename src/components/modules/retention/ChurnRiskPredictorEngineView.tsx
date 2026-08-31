import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnRiskPredictorEngineService, ChurnPredictionEngineItem } from '../../../services/churnRiskPredictorEngineService';
import { ShieldAlert, Cpu, AlertTriangle } from 'lucide-react';

export const ChurnRiskPredictorEngineView: React.FC = () => {
  const predictions = useMemo(() => churnRiskPredictorEngineService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ChurnPredictionEngineItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'predictedChurnRiskScore',
      header: 'Predicted Risk Score',
      align: 'center' as const,
      cell: (row: ChurnPredictionEngineItem) => (
        <span className="font-bold font-mono text-rose-600 text-base">{row.predictedChurnRiskScore} / 100</span>
      ),
    },
    {
      key: 'keyRiskFactor',
      header: 'Primary Churn Driver',
      cell: (row: ChurnPredictionEngineItem) => (
        <Badge variant="danger" size="sm">
          {row.keyRiskFactor.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'recommendedIntervention',
      header: 'Recommended Intervention',
      cell: (row: ChurnPredictionEngineItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.recommendedIntervention}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Machine Learning Customer Churn Risk Index Engine"
        subtitle="Predict customer churn risk scores based on multi-vector signals (NPS detractor ratings, inactivity spikes, cart drop-offs)."
      />

      <Card title="Churn Risk Index Engine Predictions Table">
        <Table columns={columns} data={predictions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
