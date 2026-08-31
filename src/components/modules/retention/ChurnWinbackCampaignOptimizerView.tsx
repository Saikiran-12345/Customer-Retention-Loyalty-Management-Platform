import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { churnWinbackCampaignOptimizerService, PlaybookYieldOptimizationItem } from '../../../services/churnWinbackCampaignOptimizerService';
import { ShieldCheck, TrendingUp, RefreshCw, Zap } from 'lucide-react';

export const ChurnWinbackCampaignOptimizerView: React.FC = () => {
  const items = useMemo(() => churnWinbackCampaignOptimizerService.getAll(), []);

  const columns = [
    {
      key: 'playbookName',
      header: 'Retention Playbook Name',
      sortable: true,
      cell: (row: PlaybookYieldOptimizationItem) => <span className="font-bold text-slate-900 dark:text-white">{row.playbookName}</span>,
    },
    {
      key: 'targetedChurnRiskSegment',
      header: 'Target Churn Segment',
      cell: (row: PlaybookYieldOptimizationItem) => <Badge variant="primary" size="sm">{row.targetedChurnRiskSegment}</Badge>,
    },
    {
      key: 'mitigationSuccessRatePct',
      header: 'Mitigation Success Rate',
      align: 'center' as const,
      cell: (row: PlaybookYieldOptimizationItem) => <span className="font-bold font-mono text-emerald-600">{row.mitigationSuccessRatePct}%</span>,
    },
    {
      key: 'averageNetRoiPercentage',
      header: 'Average Net ROI %',
      align: 'center' as const,
      cell: (row: PlaybookYieldOptimizationItem) => <span className="font-bold font-mono text-indigo-600">+{row.averageNetRoiPercentage}% ROI</span>,
    },
    {
      key: 'recommendationStatus',
      header: 'AI Recommendation',
      align: 'right' as const,
      cell: (row: PlaybookYieldOptimizationItem) => (
        <Badge variant={row.recommendationStatus === 'increase_budget' ? 'success' : 'primary'} size="sm">
          {row.recommendationStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Mitigation Playbook Yield & ROI Optimization Engine"
        subtitle="Evaluate retention playbook mitigation success rates, ROI percentages, and automated budget optimization recommendations."
      />

      <Card title="Retention Playbook Optimization Audit Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
