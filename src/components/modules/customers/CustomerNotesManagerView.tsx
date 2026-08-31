import React, { useState } from 'react';
import { PageHeader, Card, Button, Input, Select, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { CustomerNote } from '../../../types';
import { useNotifications } from '../../../hooks';
import { formatRelativeTime } from '../../../utils/formatters';
import { FileText, Plus, Pin, Trash2, Search, MessageCircle } from 'lucide-react';

export const CustomerNotesManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const customers = customerService.getAll();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [noteCategory, setNoteCategory] = useState<'Call' | 'Email' | 'Meeting' | 'Issue' | 'General'>('Call');
  const [noteContent, setNoteContent] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  const [notesList, setNotesList] = useState<CustomerNote[]>([
    {
      id: 'n-1',
      customerId: customers[0]?.id || 'cust-101',
      authorName: 'Sarah Jenkins',
      content: 'Customer called to confirm express shipping address for high-value order.',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      isImportant: true,
    },
    {
      id: 'n-2',
      customerId: customers[0]?.id || 'cust-101',
      authorName: 'Sarah Jenkins',
      content: 'Sent loyalty tier double points promotion offer code via email.',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      isImportant: false,
    },
  ]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;

    const newNote: CustomerNote = {
      id: `note-${Date.now()}`,
      customerId: selectedCustomerId,
      authorName: 'Sarah Jenkins',
      content: `[${noteCategory}] ${noteContent.trim()}`,
      createdAt: new Date().toISOString(),
      isImportant,
    };

    setNotesList([newNote, ...notesList]);
    setNoteContent('');
    setIsImportant(false);
    addToast('success', 'Note Added', 'Internal customer note saved.');
  };

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  return (
    <div className="space-y-6">
      <PageHeader title="Customer Internal Notes Directory" subtitle="Record and audit internal support notes, call summaries, and customer account alerts." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Add Internal Customer Note" className="lg:col-span-1">
          <form onSubmit={handleAddNote} className="space-y-3 text-xs">
            <Select
              label="Select Customer"
              value={selectedCustomerId}
              onChange={e => setSelectedCustomerId(e.target.value)}
              options={customers.map(c => ({
                label: `${c.firstName} ${c.lastName}`,
                value: c.id,
              }))}
            />
            <Select
              label="Interaction Category"
              value={noteCategory}
              onChange={e => setNoteCategory(e.target.value as any)}
              options={[
                { label: 'Phone Call Summary', value: 'Call' },
                { label: 'Email Interaction', value: 'Email' },
                { label: 'In-Person Meeting', value: 'Meeting' },
                { label: 'Support Issue Resolution', value: 'Issue' },
                { label: 'General Internal Note', value: 'General' },
              ]}
            />
            <Input
              label="Note Details"
              value={noteContent}
              onChange={e => setNoteContent(e.target.value)}
              required
              placeholder="Type customer note details..."
            />
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={isImportant}
                onChange={e => setIsImportant(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>Mark as High Importance Alert Pin</span>
            </label>
            <Button type="submit" variant="primary" className="w-full" leftIcon={<Plus className="w-4 h-4" />}>
              Save Note
            </Button>
          </form>
        </Card>

        <Card title={`Notes Feed for ${selectedCustomer ? selectedCustomer.firstName + ' ' + selectedCustomer.lastName : 'Customer'}`} className="lg:col-span-2">
          <div className="space-y-3">
            {notesList.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center">No notes logged yet.</p>
            ) : (
              notesList.map(note => (
                <div
                  key={note.id}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    note.isImportant
                      ? 'bg-amber-50/50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                      <span>{note.authorName}</span>
                      {note.isImportant && (
                        <Badge variant="warning" size="sm">
                          PINNED ALERT
                        </Badge>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">{formatRelativeTime(note.createdAt)}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">{note.content}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
