import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { cohortMonthlyChurnPredictorService } from '../../../services/cohortMonthlyChurnPredictorService';
import { CohortChurnPredictionPoint } from '../../../utils/cohortMonthlyChurnEngine';
import { Users, TrendingDown, Layers } from 'lucide-react';

export const CohortMonthlyChurnPredictorView: React.FC = () => {
  const predictions = useMemo(() => cohortMonthlyChurnPredictorService.getPredictions(), []);

  const columns = [
    {
      key: 'cohortMonth',
      header: 'Monthly Customer Cohort',
      sortable: true,
      cell: (row: CohortChurnPredictionPoint) => <span className="font-bold text-slate-900 dark:text-white">{row.cohortMonth}</span>,
    },
    {
      key: 'initialCohortSize',
      header: 'Initial Cohort Size',
      align: 'center' as const,
      cell: (row: CohortChurnPredictionPoint) => <span className="font-bold font-mono text-indigo-600">{row.initialCohortSize} members</span>,
    },
    {
      key: 'month1RetentionPct',
      header: 'Month 1 Retention',
      align: 'center' as const,
      cell: (row: CohortChurnPredictionPoint) => <span className="font-mono text-slate-600">{row.month1RetentionPct}%</span>,
    },
    {
      key: 'month6RetentionPct',
      header: 'Month 6 Retention',
      align: 'center' as const,
      cell: (row: CohortChurnPredictionPoint) => <span className="font-mono text-slate-600">{row.month6RetentionPct}%</span>,
    },
    {
      key: 'predictedMonth12RetentionPct',
      header: 'Predicted Month 12 Retention',
      align: 'right' as const,
      cell: (row: CohortChurnPredictionPoint) => <span className="font-bold font-mono text-emerald-600">{row.predictedMonth12RetentionPct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Monthly Customer Cohort Retention & Churn Rate Predictor Matrix"
        subtitle="Predictive retention decay curves for customer sign-up cohorts at Month 1, Month 3, Month 6, and Month 12."
      />

      <Card title="Cohort Retention Prediction Audit Table">
        <Table columns={columns} data={predictions} keyExtractor={r => r.cohortMonth} />
      </Card>
    </div>
  );
};
