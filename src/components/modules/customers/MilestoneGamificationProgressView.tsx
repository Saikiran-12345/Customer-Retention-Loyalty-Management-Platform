import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { milestoneGamificationProgressService, MilestoneProgressItem } from '../../../services/milestoneGamificationProgressService';
import { formatCurrency } from '../../../utils/formatters';
import { Trophy, Award, Target, Sparkles } from 'lucide-react';

export const MilestoneGamificationProgressView: React.FC = () => {
  const items = useMemo(() => milestoneGamificationProgressService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: MilestoneProgressItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'nextMilestoneTitle',
      header: 'Next Target Milestone',
      cell: (row: MilestoneProgressItem) => <span className="font-bold text-indigo-600 dark:text-indigo-400">{row.nextMilestoneTitle}</span>,
    },
    {
      key: 'currentProgressPct',
      header: 'Gamification Progress',
      align: 'center' as const,
      cell: (row: MilestoneProgressItem) => (
        <div className="w-32">
          <div className="flex justify-between text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 mb-1">
            <span>{row.currentProgressPct}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${row.currentProgressPct}%` }}></div>
          </div>
        </div>
      ),
    },
    {
      key: 'remainingSpendToUnlock',
      header: 'Remaining Spend to Unlock',
      align: 'right' as const,
      cell: (row: MilestoneProgressItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.remainingSpendToUnlock)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Membership Milestone Gamification Progress Tracker"
        subtitle="Track member progress bars toward next tier status unlock, remaining spend needed, and reward perks."
      />

      <Card title="Milestone Progress Tracker Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
