import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnScoreHistoricalTrajectoryEngineService, ChurnTrajectoryEngineRecord } from '../../../services/churnScoreHistoricalTrajectoryEngineService';
import { ShieldAlert, TrendingUp, TrendingDown, Activity } from 'lucide-react';

export const ChurnScoreHistoricalTrajectoryEngineView: React.FC = () => {
  const records = useMemo(() => churnScoreHistoricalTrajectoryEngineService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: ChurnTrajectoryEngineRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'churnRiskScoreCurrent',
      header: 'Monthly Risk Progression (M1 ➔ M2 ➔ Current)',
      cell: (row: ChurnTrajectoryEngineRecord) => (
        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">
          {row.churnRiskScoreMonth1} ➔ {row.churnRiskScoreMonth2} ➔ <span className="text-rose-600">{row.churnRiskScoreCurrent}</span>
        </span>
      ),
    },
    {
      key: 'riskTrajectoryDirection',
      header: 'Risk Trajectory Trend',
      cell: (row: ChurnTrajectoryEngineRecord) => (
        <Badge variant={row.riskTrajectoryDirection === 'deteriorating_risk' ? 'danger' : 'success'} size="sm">
          {row.riskTrajectoryDirection.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'assignedInterventionPlaybook',
      header: 'Assigned Intervention Playbook',
      align: 'right' as const,
      cell: (row: ChurnTrajectoryEngineRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.assignedInterventionPlaybook}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Risk Score Historical Trajectory & Trend Engine"
        subtitle="Track 3-month historical churn risk score progressions (Month 1 ➔ Month 2 ➔ Current) and trajectory trends."
      />

      <Card title="Churn Trajectory Engine Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
