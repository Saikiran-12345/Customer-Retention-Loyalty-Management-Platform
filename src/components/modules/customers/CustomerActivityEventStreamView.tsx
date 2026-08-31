import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerActivityEventStreamService, CustomerActivityEvent } from '../../../services/customerActivityEventStreamService';
import { Activity, ShieldCheck, Clock } from 'lucide-react';

export const CustomerActivityEventStreamView: React.FC = () => {
  const events = useMemo(() => customerActivityEventStreamService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerActivityEvent) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'eventType',
      header: 'Event Type',
      cell: (row: CustomerActivityEvent) => (
        <Badge variant={row.eventType === 'checkout_completed' ? 'success' : row.eventType === 'points_redeemed' ? 'primary' : 'warning'} size="sm">
          {row.eventType.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'eventDescription',
      header: 'Event Description',
      cell: (row: CustomerActivityEvent) => <span className="text-xs text-slate-700 dark:text-slate-300">{row.eventDescription}</span>,
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      align: 'right' as const,
      cell: (row: CustomerActivityEvent) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Real-Time Customer Activity Event Stream & Audit Trail"
        subtitle="Live event stream auditing member website logins, cart additions, checkouts, points redemptions, and reviews."
      />

      <Card title="Live Event Stream Audit Table">
        <Table columns={columns} data={events} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
