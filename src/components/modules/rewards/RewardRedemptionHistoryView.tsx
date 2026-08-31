import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyService } from '../../../services/loyaltyService';
import { RewardRedemption } from '../../../types';
import { formatDate, formatRelativeTime } from '../../../utils/formatters';
import { Ticket, Gift, CheckCircle } from 'lucide-react';

export const RewardRedemptionHistoryView: React.FC = () => {
  const redemptions = useMemo(() => loyaltyService.getRedemptions(), []);

  const columns = [
    {
      key: 'rewardTitle',
      header: 'Reward Item',
      sortable: true,
      cell: (row: RewardRedemption) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.rewardTitle}</span>
          <span className="text-[11px] text-slate-400 font-mono">Coupon: {row.couponCode}</span>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'Redeemed By',
      sortable: true,
      cell: (row: RewardRedemption) => <span className="font-semibold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'pointsSpent',
      header: 'Points Spent',
      align: 'right' as const,
      cell: (row: RewardRedemption) => <span className="font-bold text-rose-600">-{row.pointsSpent} pts</span>,
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row: RewardRedemption) => (
        <Badge variant={row.status === 'used' ? 'success' : 'warning'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'redeemedAt',
      header: 'Date',
      align: 'right' as const,
      cell: (row: RewardRedemption) => <span className="text-xs text-slate-400">{formatDate(row.redeemedAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Reward Redemptions Audit History" subtitle="Comprehensive log of point redemptions, coupon code generation, and store credit usage." />
      <Card title="Reward Redemptions History Log">
        <Table columns={columns} data={redemptions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
