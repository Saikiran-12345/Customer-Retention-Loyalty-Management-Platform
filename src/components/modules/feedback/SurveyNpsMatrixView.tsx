import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { surveyNpsMatrixService, NpsDistributionMetric } from '../../../services/surveyNpsMatrixService';
import { MessageSquare, Sparkles, PieChart } from 'lucide-react';

export const SurveyNpsMatrixView: React.FC = () => {
  const matrix = useMemo(() => surveyNpsMatrixService.getAll(), []);

  const columns = [
    {
      key: 'quarterPeriod',
      header: 'Quarterly Period',
      sortable: true,
      cell: (row: NpsDistributionMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.quarterPeriod}</span>,
    },
    {
      key: 'promoterPercentage',
      header: 'Promoters (9-10)',
      align: 'center' as const,
      cell: (row: NpsDistributionMetric) => <span className="font-bold font-mono text-emerald-600">{row.promoterPercentage}%</span>,
    },
    {
      key: 'passivePercentage',
      header: 'Passives (7-8)',
      align: 'center' as const,
      cell: (row: NpsDistributionMetric) => <span className="font-mono text-amber-600">{row.passivePercentage}%</span>,
    },
    {
      key: 'detractorPercentage',
      header: 'Detractors (0-6)',
      align: 'center' as const,
      cell: (row: NpsDistributionMetric) => <span className="font-bold font-mono text-rose-600">{row.detractorPercentage}%</span>,
    },
    {
      key: 'netPromoterScore',
      header: 'Net NPS Score',
      align: 'right' as const,
      cell: (row: NpsDistributionMetric) => <span className="font-extrabold font-mono text-indigo-600 text-base">+{row.netPromoterScore}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quarterly Net Promoter Score (NPS) Breakdown & Promoter/Detractor Matrix"
        subtitle="Track quarterly promoter percentages, passives, detractors, and net NPS score trajectories."
      />

      <Card title="Quarterly NPS Distribution Table">
        <Table columns={columns} data={matrix} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
