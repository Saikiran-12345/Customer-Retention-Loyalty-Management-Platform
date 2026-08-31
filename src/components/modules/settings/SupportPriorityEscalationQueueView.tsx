import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportPriorityEscalationQueueService, PriorityEscalationTicket } from '../../../services/supportPriorityEscalationQueueService';
import { ShieldAlert, Headset, Clock } from 'lucide-react';

export const SupportPriorityEscalationQueueView: React.FC = () => {
  const tickets = useMemo(() => supportPriorityEscalationQueueService.getAll(), []);

  const columns = [
    {
      key: 'ticketNumber',
      header: 'Escalated Ticket Ref',
      sortable: true,
      cell: (row: PriorityEscalationTicket) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.ticketNumber}</span>
          <span className="text-[11px] text-slate-400">{row.customerName} ({row.customerTier})</span>
        </div>
      ),
    },
    {
      key: 'escalationReason',
      header: 'Escalation Trigger Reason',
      cell: (row: PriorityEscalationTicket) => (
        <Badge variant="primary" size="sm">
          {row.escalationReason.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'priorityLevel',
      header: 'Priority',
      cell: (row: PriorityEscalationTicket) => (
        <Badge variant={row.priorityLevel === 'urgent' ? 'danger' : 'warning'} size="sm">
          {row.priorityLevel.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'openTimeHours',
      header: 'Open SLA Hours',
      align: 'center' as const,
      cell: (row: PriorityEscalationTicket) => <span className="font-bold font-mono text-indigo-600">{row.openTimeHours} hrs</span>,
    },
    {
      key: 'assignedManager',
      header: 'Assigned Manager',
      align: 'right' as const,
      cell: (row: PriorityEscalationTicket) => <span className="font-mono text-xs text-slate-500">{row.assignedManager}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Ticket Priority Escalation Queue & Manager Routing"
        subtitle="Audit high-priority VIP customer escalations, payment dispute tickets, and manager assignments."
      />

      <Card title="Priority Ticket Escalation Queue Table">
        <Table columns={columns} data={tickets} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
