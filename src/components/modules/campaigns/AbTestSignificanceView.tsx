import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { abTestSignificanceService } from '../../../services/abTestSignificanceService';
import { StatisticalSignificanceResult } from '../../../utils/abTestSignificanceEngine';
import { Split, Trophy, Sparkles } from 'lucide-react';

export const AbTestSignificanceView: React.FC = () => {
  const results = useMemo(() => abTestSignificanceService.getSignificanceResults(), []);

  const columns = [
    {
      key: 'experimentName',
      header: 'Marketing Split Experiment',
      sortable: true,
      cell: (row: StatisticalSignificanceResult) => <span className="font-bold text-slate-900 dark:text-white">{row.experimentName}</span>,
    },
    {
      key: 'sampleSizeA',
      header: 'Sample Size A / B',
      align: 'center' as const,
      cell: (row: StatisticalSignificanceResult) => <span className="font-mono text-slate-600">{row.sampleSizeA} vs {row.sampleSizeB}</span>,
    },
    {
      key: 'pConfidencePct',
      header: 'Statistical Confidence (p-value)',
      align: 'center' as const,
      cell: (row: StatisticalSignificanceResult) => <span className="font-bold font-mono text-indigo-600">{row.pConfidencePct}% Confidence</span>,
    },
    {
      key: 'isSignificantAt95',
      header: '95% Significance Threshold',
      align: 'right' as const,
      cell: (row: StatisticalSignificanceResult) => (
        <Badge variant={row.isSignificantAt95 ? 'success' : 'warning'} size="sm">
          {row.isSignificantAt95 ? 'SIGNIFICANT WINNER' : 'INCONCLUSIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign A/B Test Statistical Significance Calculator"
        subtitle="Chi-square & z-score statistical confidence calculator validating campaign split test winners."
      />

      <Card title="Statistical Significance Experiments Table">
        <Table columns={columns} data={results} keyExtractor={r => r.experimentName} />
      </Card>
    </div>
  );
};
