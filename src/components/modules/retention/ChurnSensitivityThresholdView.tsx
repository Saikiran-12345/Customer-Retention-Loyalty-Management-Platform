import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnSensitivityThresholdService, SensitivityMatrixRule } from '../../../services/churnSensitivityThresholdService';
import { ShieldAlert, Sliders, Activity } from 'lucide-react';

export const ChurnSensitivityThresholdView: React.FC = () => {
  const rules = useMemo(() => churnSensitivityThresholdService.getAll(), []);

  const columns = [
    {
      key: 'segmentName',
      header: 'Customer Segment',
      sortable: true,
      cell: (row: SensitivityMatrixRule) => <span className="font-bold text-slate-900 dark:text-white">{row.segmentName}</span>,
    },
    {
      key: 'churnRiskThresholdScore',
      header: 'Churn Cutoff Score',
      align: 'center' as const,
      cell: (row: SensitivityMatrixRule) => <span className="font-bold font-mono text-rose-600">{row.churnRiskThresholdScore} / 100</span>,
    },
    {
      key: 'sensitivityMultiplier',
      header: 'Sensitivity Multiplier',
      align: 'center' as const,
      cell: (row: SensitivityMatrixRule) => <span className="font-mono text-indigo-600 font-bold">{row.sensitivityMultiplier}x</span>,
    },
    {
      key: 'autoEscalatedAlertsCount',
      header: 'Escalated Alerts',
      align: 'right' as const,
      cell: (row: SensitivityMatrixRule) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.autoEscalatedAlertsCount} alerts</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Retention Churn Risk Sensitivity & Threshold Matrix"
        subtitle="Manage segment-specific churn risk score sensitivity multipliers and automated escalation triggers."
      />

      <Card title="Churn Sensitivity Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
