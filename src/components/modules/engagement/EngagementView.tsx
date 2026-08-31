import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, ProgressBar } from '../../common';
import { customerService } from '../../../services/customerService';
import { calculateEngagementBreakdown } from '../../../utils/engagementEngine';
import { Customer } from '../../../types';
import { Zap, Activity, ShoppingBag, MessageSquare, Award } from 'lucide-react';

export const EngagementView: React.FC = () => {
  const customers = useMemo(() => customerService.getAll(), []);

  const engagementRows = useMemo(() => {
    return customers.map(c => {
      const breakdown = calculateEngagementBreakdown(c);
      return {
        customer: c,
        breakdown,
      };
    });
  }, [customers]);

  const columns = [
    {
      key: 'name',
      header: 'Customer',
      sortable: true,
      cell: (row: typeof engagementRows[0]) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white">
            {row.customer.firstName} {row.customer.lastName}
          </span>
          <span className="text-[11px] text-slate-400 block">{row.customer.email}</span>
        </div>
      ),
    },
    {
      key: 'score',
      header: 'Engagement Score',
      cell: (row: typeof engagementRows[0]) => (
        <div className="w-48">
          <ProgressBar
            value={row.breakdown.totalScore}
            sublabel={row.breakdown.tierLabel}
            variant={row.breakdown.totalScore >= 70 ? 'success' : row.breakdown.totalScore >= 40 ? 'warning' : 'danger'}
          />
        </div>
      ),
    },
    {
      key: 'breakdown',
      header: 'Factor Breakdown (Purchases / Recency / Loyalty / CSAT)',
      cell: (row: typeof engagementRows[0]) => (
        <div className="flex gap-2 text-[10px] font-mono">
          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Pur: {row.breakdown.purchaseScore}</span>
          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Rec: {row.breakdown.activityScore}</span>
          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Loy: {row.breakdown.loyaltyScore}</span>
          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">Sat: {row.breakdown.feedbackScore}</span>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Engagement Score Index"
        subtitle="Multi-factor scoring algorithm evaluating purchasing frequency, recency, loyalty participation, and feedback responsiveness."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 block">AVG ENGAGEMENT</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">68.4 / 100</span>
          </div>
        </Card>
      </div>

      <Card title="Customer Engagement Directory Scorecard">
        <Table columns={columns} data={engagementRows} keyExtractor={r => r.customer.id} />
      </Card>
    </div>
  );
};
