import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { followupService } from '../../../services/followupService';
import { customerService } from '../../../services/customerService';
import { Followup, FollowupChannel, FollowupPriority } from '../../../types';
import { useNotifications, useModal } from '../../../hooks';
import { formatDate } from '../../../utils/formatters';
import { Calendar, Plus, CheckCircle, Clock } from 'lucide-react';

export const FollowupsView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const followups = useMemo(() => followupService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);
  const stats = useMemo(() => followupService.getSummaryStats(), [refreshTrigger]);

  const addModal = useModal();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [channel, setChannel] = useState<FollowupChannel>('phone_call');
  const [priority, setPriority] = useState<FollowupPriority>('high');
  const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().split('T')[0]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);
    if (!customer) return;

    followupService.create({
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      title,
      description,
      channel,
      priority,
      scheduledDate,
      assignedUser: 'Sarah Jenkins',
    });

    addToast('success', 'Follow-up Scheduled', `Follow-up for ${customer.firstName} saved.`);
    addModal.close();
    setTitle('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const handleComplete = (id: string) => {
    followupService.update(id, { status: 'completed' });
    addToast('success', 'Task Completed', 'Marked follow-up task as complete.');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'title',
      header: 'Task Title & Customer',
      sortable: true,
      cell: (row: Followup) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.title}</span>
          <span className="text-[11px] text-slate-400">{row.customerName} • {row.channel}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row: Followup) => (
        <Badge
          variant={row.status === 'completed' ? 'success' : row.status === 'overdue' ? 'danger' : 'warning'}
          size="sm"
        >
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'scheduledDate',
      header: 'Scheduled Date',
      sortable: true,
      cell: (row: Followup) => <span className="font-medium text-slate-700 dark:text-slate-300">{formatDate(row.scheduledDate)}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: Followup) =>
        row.status !== 'completed' ? (
          <Button variant="outline" size="sm" onClick={() => handleComplete(row.id)}>
            Mark Complete
          </Button>
        ) : (
          <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Follow-ups & Outreach Schedule"
        subtitle="Manage scheduled phone outreach, email follow-ups, and customer retention task reminders."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Follow-up
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">TOTAL REMINDERS</span>
          <span className="text-2xl font-bold">{stats.totalFollowups}</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">PENDING</span>
          <span className="text-2xl font-bold text-amber-600">{stats.pendingCount}</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">OVERDUE</span>
          <span className="text-2xl font-bold text-rose-600">{stats.overdueCount}</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">COMPLETION RATE</span>
          <span className="text-2xl font-bold text-emerald-600">{stats.completionRate}%</span>
        </Card>
      </div>

      <Card title="Scheduled Follow-up Reminders">
        <Table columns={columns} data={followups} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Schedule Customer Follow-up"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Schedule Task
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <Select
            label="Customer"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName}`,
              value: c.id,
            }))}
          />
          <Input
            label="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            placeholder="e.g. Phone call to discuss feedback"
          />
          <Input
            label="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Channel"
              value={channel}
              onChange={e => setChannel(e.target.value as FollowupChannel)}
              options={[
                { label: 'Phone Call', value: 'phone_call' },
                { label: 'Email', value: 'email' },
                { label: 'SMS', value: 'sms' },
              ]}
            />
            <Input
              label="Scheduled Date"
              type="date"
              value={scheduledDate}
              onChange={e => setScheduledDate(e.target.value)}
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
