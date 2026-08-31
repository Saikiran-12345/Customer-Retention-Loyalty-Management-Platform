import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnScoreHistoricalTrajectoryService, ChurnTrajectoryHistoryPoint } from '../../../services/churnScoreHistoricalTrajectoryService';
import { ShieldAlert, TrendingDown, TrendingUp, Activity } from 'lucide-react';

export const ChurnScoreHistoricalTrajectoryView: React.FC = () => {
  const points = useMemo(() => churnScoreHistoricalTrajectoryService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ChurnTrajectoryHistoryPoint) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'month3Score',
      header: '3 Mos Ago Score',
      align: 'center' as const,
      cell: (row: ChurnTrajectoryHistoryPoint) => <span className="font-mono text-slate-500">{row.month3Score}</span>,
    },
    {
      key: 'month1Score',
      header: '1 Mo Ago Score',
      align: 'center' as const,
      cell: (row: ChurnTrajectoryHistoryPoint) => <span className="font-mono text-slate-600">{row.month1Score}</span>,
    },
    {
      key: 'currentMonthScore',
      header: 'Current Risk Score',
      align: 'center' as const,
      cell: (row: ChurnTrajectoryHistoryPoint) => (
        <span className={`font-bold font-mono ${row.currentMonthScore >= 60 ? 'text-rose-600' : 'text-emerald-600'}`}>
          {row.currentMonthScore} / 100
        </span>
      ),
    },
    {
      key: 'trajectoryTrend',
      header: 'Risk Trajectory',
      align: 'right' as const,
      cell: (row: ChurnTrajectoryHistoryPoint) => (
        <Badge variant={row.trajectoryTrend === 'deteriorating_risk' ? 'danger' : row.trajectoryTrend === 'improving' ? 'success' : 'primary'} size="sm">
          {row.trajectoryTrend.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Historical Customer Churn Risk Trajectory & Trend Matrix"
        subtitle="Track monthly churn risk score changes over 3 months to spot deteriorating accounts early."
      />

      <Card title="Historical Churn Trajectory Table">
        <Table columns={columns} data={points} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
