import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { nextBestActionService } from '../../../services/nextBestActionService';
import { NextBestRecommendation } from '../../../utils/nextBestActionEngine';
import { useNotifications } from '../../../hooks';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';

export const NextBestActionView: React.FC = () => {
  const { addToast } = useNotifications();
  const recommendations = useMemo(() => nextBestActionService.getRecommendations(), []);

  const handleExecuteAction = (customerName: string, headline: string) => {
    addToast('success', 'Action Executed', `Triggered "${headline}" for ${customerName}.`);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: NextBestRecommendation) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.recommendedActionText}</span>
        </div>
      ),
    },
    {
      key: 'recommendedCategory',
      header: 'Recommendation Type',
      cell: (row: NextBestRecommendation) => (
        <Badge variant={row.recommendedCategory === 'Win-Back Discount' ? 'danger' : 'primary'} size="sm">
          {row.recommendedCategory}
        </Badge>
      ),
    },
    {
      key: 'recommendedHeadline',
      header: 'Next Best Action',
      cell: (row: NextBestRecommendation) => <span className="font-semibold text-slate-800 dark:text-slate-200">{row.recommendedHeadline}</span>,
    },
    {
      key: 'priorityScore',
      header: 'Priority Score',
      align: 'center' as const,
      cell: (row: NextBestRecommendation) => <span className="font-bold font-mono text-indigo-600">{row.priorityScore}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: NextBestRecommendation) => (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Zap className="w-3.5 h-3.5" />}
          onClick={() => handleExecuteAction(row.customerName, row.recommendedHeadline)}
        >
          Execute Action
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Next-Best-Action Customer Recommendations Engine"
        subtitle="Automated next-best-action recommendations tailoring loyalty upgrades, win-back codes, and cross-sell bundles."
      />

      <Card title="Next-Best-Action Recommendations Matrix">
        <Table columns={columns} data={recommendations} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
