import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerLifetimeMilestonesService, CustomerLifetimeMilestoneItem } from '../../../services/customerLifetimeMilestonesService';
import { Trophy, Award, Gift, Sparkles } from 'lucide-react';

export const CustomerLifetimeMilestonesView: React.FC = () => {
  const items = useMemo(() => customerLifetimeMilestonesService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerLifetimeMilestoneItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'milestoneTitle',
      header: 'Achieved Milestone',
      cell: (row: CustomerLifetimeMilestoneItem) => <span className="font-bold text-slate-900 dark:text-white">{row.milestoneTitle}</span>,
    },
    {
      key: 'milestoneCategory',
      header: 'Milestone Category',
      cell: (row: CustomerLifetimeMilestoneItem) => (
        <Badge variant="primary" size="sm">
          {row.milestoneCategory.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'rewardAwardedText',
      header: 'Reward Awarded',
      align: 'right' as const,
      cell: (row: CustomerLifetimeMilestoneItem) => <span className="font-bold font-mono text-emerald-600">{row.rewardAwardedText}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Lifetime Milestones & Reward Achievement Audit"
        subtitle="Audit member account milestone achievements ($1k spend, 10th order, 1-year tenure) and reward unlocks."
      />

      <Card title="Lifetime Milestone Achievements Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
