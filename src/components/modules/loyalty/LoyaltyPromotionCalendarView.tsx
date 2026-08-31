import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { loyaltyPromotionCalendarService, PromotionCalendarEvent } from '../../../services/loyaltyPromotionCalendarService';
import { useNotifications, useModal } from '../../../hooks';
import { Calendar, Plus, Zap, Award } from 'lucide-react';

export const LoyaltyPromotionCalendarView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const events = useMemo(() => loyaltyPromotionCalendarService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [eventName, setEventName] = useState('');
  const [multiplierRate, setMultiplierRate] = useState(2.0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim()) return;

    loyaltyPromotionCalendarService.createEvent({
      eventName: eventName.trim(),
      multiplierRate: Number(multiplierRate),
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate: endDate || new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      targetCategory: 'All Catalog Products',
    });

    addToast('success', 'Promotion Scheduled', `Scheduled points promotion event "${eventName}".`);
    addModal.close();
    setEventName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'eventName',
      header: 'Points Promotion Event',
      sortable: true,
      cell: (row: PromotionCalendarEvent) => <span className="font-bold text-slate-900 dark:text-white">{row.eventName}</span>,
    },
    {
      key: 'multiplierRate',
      header: 'Points Multiplier',
      align: 'center' as const,
      cell: (row: PromotionCalendarEvent) => <span className="font-bold font-mono text-emerald-600">{row.multiplierRate}x PTS</span>,
    },
    {
      key: 'dateRange',
      header: 'Schedule Dates',
      cell: (row: PromotionCalendarEvent) => (
        <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
          {row.startDate} to {row.endDate}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right' as const,
      cell: (row: PromotionCalendarEvent) => (
        <Badge variant={row.status === 'active' ? 'success' : 'primary'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Multiplier Promotion Schedule Calendar"
        subtitle="Schedule upcoming double points weekends, triple points category sales, and promotional calendar events."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            Schedule Promotion Event
          </Button>
        }
      />

      <Card title="Scheduled Points Promotion Events Table">
        <Table columns={columns} data={events} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Schedule Points Promotion Event"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateEvent}>
              Schedule Event
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
          <Input label="Event Name" value={eventName} onChange={e => setEventName(e.target.value)} required />
          <Input
            label="Points Multiplier Rate (e.g. 2.0)"
            type="number"
            step="0.5"
            value={multiplierRate}
            onChange={e => setMultiplierRate(Number(e.target.value))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Start Date" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
            <Input label="End Date" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
          </div>
        </form>
      </Modal>
    </div>
  );
};
