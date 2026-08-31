import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsExpiryWarningDispatcherService, ExpiryDispatcherItem } from '../../../services/loyaltyPointsExpiryWarningDispatcherService';
import { Clock, Send, Coins, ShieldCheck } from 'lucide-react';

export const LoyaltyPointsExpiryWarningDispatcherView: React.FC = () => {
  const items = useMemo(() => loyaltyPointsExpiryWarningDispatcherService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Member Account',
      sortable: true,
      cell: (row: ExpiryDispatcherItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'expiringPointsBalance',
      header: 'Expiring Points',
      align: 'center' as const,
      cell: (row: ExpiryDispatcherItem) => <span className="font-bold font-mono text-rose-600">{row.expiringPointsBalance} PTS</span>,
    },
    {
      key: 'daysRemainingToExpiry',
      header: 'Days Left to Expiry',
      align: 'center' as const,
      cell: (row: ExpiryDispatcherItem) => <span className="font-bold font-mono text-indigo-600">{row.daysRemainingToExpiry} days</span>,
    },
    {
      key: 'smsDispatchStatus',
      header: 'SMS Dispatch Status',
      align: 'right' as const,
      cell: (row: ExpiryDispatcherItem) => (
        <Badge variant="success" size="sm">
          DISPATCHED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Expiration Countdown & Automated SMS Push Dispatcher"
        subtitle="Audit automated SMS push notifications dispatched before member points expire."
      />

      <Card title="SMS Dispatcher Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
