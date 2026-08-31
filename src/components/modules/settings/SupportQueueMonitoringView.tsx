import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { supportQueueMonitoringService, SupportTicketQueueItem } from '../../../services/supportQueueMonitoringService';
import { useNotifications } from '../../../hooks';
import { Headset, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

export const SupportQueueMonitoringView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tickets = useMemo(() => supportQueueMonitoringService.getAll(), [refreshTrigger]);

  const handleResolve = (id: string, subject: string) => {
    supportQueueMonitoringService.resolveTicket(id);
    addToast('success', 'Ticket Resolved', `Closed support ticket "${subject}".`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ticketSubject',
      header: 'Support Queue Ticket Subject',
      sortable: true,
      cell: (row: SupportTicketQueueItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.ticketSubject}</span>
          <span className="text-[11px] text-slate-400">Customer: {row.customerName} ({row.customerTier})</span>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      cell: (row: SupportTicketQueueItem) => (
        <Badge variant={row.priority === 'urgent' ? 'danger' : row.priority === 'high' ? 'warning' : 'primary'} size="sm">
          {row.priority.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'slaOpenHours',
      header: 'Open SLA Duration',
      align: 'center' as const,
      cell: (row: SupportTicketQueueItem) => <span className="font-bold font-mono text-indigo-600">{row.slaOpenHours} hrs</span>,
    },
    {
      key: 'status',
      header: 'Ticket Status',
      align: 'right' as const,
      cell: (row: SupportTicketQueueItem) =>
        row.status === 'resolved' ? (
          <Badge variant="success" size="sm">
            RESOLVED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleResolve(row.id, row.ticketSubject)}>
            Resolve Ticket
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support Queue & Real-Time SLA Monitoring Center"
        subtitle="Monitor incoming support tickets, SLA open times, agent assignments, and VIP escalation queues."
      />

      <Card title="Live Support Ticket Queue Table">
        <Table columns={columns} data={tickets} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
