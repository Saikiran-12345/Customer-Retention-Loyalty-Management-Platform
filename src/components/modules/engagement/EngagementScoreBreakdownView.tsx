import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, ProgressBar } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { feedbackService } from '../../../services/feedbackService';
import { calculateCustomerEngagementFactors, EngagementFactorMetrics } from '../../../utils/customerEngagementCalculatorEngine';
import { Zap, Activity, Flame } from 'lucide-react';

export const EngagementScoreBreakdownView: React.FC = () => {
  const customers = useMemo(() => customerService.getAll(), []);
  const purchases = useMemo(() => purchaseService.getAll(), []);
  const feedbacks = useMemo(() => feedbackService.getAll(), []);

  const profiles = useMemo(() => {
    return customers.map(c => calculateCustomerEngagementFactors(c, purchases, feedbacks));
  }, [customers, purchases, feedbacks]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: EngagementFactorMetrics) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'engagementTier',
      header: 'Engagement Tier',
      cell: (row: EngagementFactorMetrics) => (
        <Badge
          variant={
            row.engagementTier === 'Champion Engaged'
              ? 'warning'
              : row.engagementTier === 'Dormant'
              ? 'danger'
              : 'primary'
          }
          size="sm"
        >
          {row.engagementTier}
        </Badge>
      ),
    },
    {
      key: 'compositeEngagementScore',
      header: 'Composite Score',
      align: 'center' as const,
      cell: (row: EngagementFactorMetrics) => (
        <span className="font-extrabold font-mono text-indigo-600 text-sm">{row.compositeEngagementScore} / 100</span>
      ),
    },
    {
      key: 'recencyFactorScore',
      header: 'Recency Score',
      cell: (row: EngagementFactorMetrics) => <ProgressBar value={row.recencyFactorScore} variant="info" />,
    },
    {
      key: 'csatSatisfactionFactorScore',
      header: 'CSAT Score',
      cell: (row: EngagementFactorMetrics) => <ProgressBar value={row.csatSatisfactionFactorScore} variant="success" />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Factor Customer Engagement Index"
        subtitle="Decompose customer engagement scores into Recency, Frequency, Loyalty Participation, and CSAT sub-factors."
      />
      <Card title="Customer Engagement Index Factor Audit">
        <Table columns={columns} data={profiles} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
