import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { abTestSplitDecisionService, AbTestDecisionItem } from '../../../services/abTestSplitDecisionService';
import { Split, Trophy, CheckCircle2 } from 'lucide-react';

export const AbTestSplitDecisionView: React.FC = () => {
  const decisions = useMemo(() => abTestSplitDecisionService.getAll(), []);

  const columns = [
    {
      key: 'experimentTitle',
      header: 'Campaign Split Experiment',
      sortable: true,
      cell: (row: AbTestDecisionItem) => <span className="font-bold text-slate-900 dark:text-white">{row.experimentTitle}</span>,
    },
    {
      key: 'winnerVariant',
      header: 'Winning Variant',
      cell: (row: AbTestDecisionItem) => (
        <Badge variant="success" size="sm">
          🏆 {row.winnerVariant}
        </Badge>
      ),
    },
    {
      key: 'confidenceScorePct',
      header: 'Statistical Confidence',
      align: 'center' as const,
      cell: (row: AbTestDecisionItem) => <span className="font-bold font-mono text-indigo-600">{row.confidenceScorePct}%</span>,
    },
    {
      key: 'autoPromotedStatus',
      header: 'Auto-Promotion Status',
      align: 'right' as const,
      cell: (row: AbTestDecisionItem) => (
        <Badge variant="primary" size="sm">
          {row.autoPromotedStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign A/B Test Variant Split Decision Engine"
        subtitle="Audit statistical confidence evaluations and automated 100% winner audience promotions."
      />

      <Card title="A/B Split Test Decisions Table">
        <Table columns={columns} data={decisions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
