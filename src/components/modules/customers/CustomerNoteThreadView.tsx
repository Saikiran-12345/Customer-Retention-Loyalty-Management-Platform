import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerNoteThreadService, CustomerNoteThreadItem } from '../../../services/customerNoteThreadService';
import { customerService } from '../../../services/customerService';
import { formatRelativeTime } from '../../../utils/formatters';
import { useNotifications, useModal } from '../../../hooks';
import { MessageSquare, Plus, Pin, Check } from 'lucide-react';

export const CustomerNoteThreadView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const notes = useMemo(() => customerNoteThreadService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), []);

  const addModal = useModal();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [noteText, setNoteText] = useState('');
  const [category, setCategory] = useState<CustomerNoteThreadItem['category']>('general');
  const [isPinned, setIsPinned] = useState(false);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    const customer = customerService.getById(selectedCustomerId);
    customerNoteThreadService.addNote(
      selectedCustomerId,
      customer ? `${customer.firstName} ${customer.lastName}` : 'Customer Account',
      noteText.trim(),
      category,
      isPinned
    );

    addToast('success', 'Note Added', 'Attached internal agent note record.');
    addModal.close();
    setNoteText('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerNoteThreadItem) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: CustomerNoteThreadItem) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'noteText',
      header: 'Agent Note Content',
      cell: (row: CustomerNoteThreadItem) => (
        <div className="flex items-center gap-2">
          {row.isPinned && <Pin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />}
          <span className="text-xs text-slate-700 dark:text-slate-200">{row.noteText}</span>
        </div>
      ),
    },
    {
      key: 'authorAgent',
      header: 'Agent',
      align: 'right' as const,
      cell: (row: CustomerNoteThreadItem) => <span className="text-xs font-semibold text-slate-500">{row.authorAgent}</span>,
    },
    {
      key: 'createdAt',
      header: 'Time',
      align: 'right' as const,
      cell: (row: CustomerNoteThreadItem) => <span className="text-xs text-slate-400">{formatRelativeTime(row.createdAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Internal Agent Notes & Thread History"
        subtitle="Review internal team notes, pinned account alerts, call summaries, and VIP special requests."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Internal Note
          </Button>
        }
      />

      <Card title="Agent Internal Notes Audit Log Table">
        <Table columns={columns} data={notes} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Internal Customer Note"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddNote}>
              Save Note
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddNote} className="space-y-3 text-xs">
          <Select
            label="Target Customer Profile"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName} (${c.email})`,
              value: c.id,
            }))}
          />
          <Select
            label="Note Category Tag"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'General Note', value: 'general' },
              { label: 'Outreach Call Log', value: 'call_log' },
              { label: 'Escalated Complaint', value: 'escalation' },
              { label: 'VIP Special Request', value: 'vip_request' },
              { label: 'Billing & Refund Note', value: 'billing' },
            ]}
          />
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Note Content Description</label>
            <textarea
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              rows={4}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
