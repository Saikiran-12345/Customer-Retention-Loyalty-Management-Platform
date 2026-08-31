import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select, StatCard } from '../../common';
import { feedbackService } from '../../../services/feedbackService';
import { customerService } from '../../../services/customerService';
import { CustomerFeedback, FeedbackCategory } from '../../../types';
import { useNotifications, useModal } from '../../../hooks';
import { formatDate } from '../../../utils/formatters';
import { MessageSquare, Plus, Star, Smile, Meh, Frown } from 'lucide-react';

export const FeedbackView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const stats = useMemo(() => feedbackService.getSummaryStats(), [refreshTrigger]);
  const feedbacks = useMemo(() => feedbackService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);

  const addModal = useModal();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState<FeedbackCategory>('loyalty_program');
  const [comments, setComments] = useState('');

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);
    if (!customer) return;

    feedbackService.create({
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerEmail: customer.email,
      rating,
      npsScore: Math.round((rating / 5) * 10),
      category,
      comments,
      sentiment: rating >= 4 ? 'positive' : rating === 3 ? 'neutral' : 'negative',
    });

    addToast('success', 'Feedback Recorded', 'Customer feedback was saved successfully.');
    addModal.close();
    setComments('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: CustomerFeedback) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>
          <span className="text-[11px] text-slate-400 block">{row.customerEmail}</span>
        </div>
      ),
    },
    {
      key: 'rating',
      header: 'CSAT Rating',
      sortable: true,
      cell: (row: CustomerFeedback) => (
        <div className="flex items-center gap-1 text-amber-500 font-bold">
          <Star className="w-4 h-4 fill-current" />
          <span>{row.rating} / 5</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: CustomerFeedback) => (
        <Badge variant="default" size="sm">
          {row.category.replace('_', ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'comments',
      header: 'Comments',
      cell: (row: CustomerFeedback) => <span className="text-xs text-slate-700 dark:text-slate-300 italic">"{row.comments}"</span>,
    },
    {
      key: 'createdAt',
      header: 'Date',
      align: 'right' as const,
      cell: (row: CustomerFeedback) => <span className="text-xs text-slate-400">{formatDate(row.createdAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback & NPS"
        subtitle="Track CSAT ratings, Net Promoter Score, and sentiment analysis."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            Submit Feedback
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard title="Net Promoter Score (NPS)" value={stats.nps.npsScore > 0 ? `+${stats.nps.npsScore}` : stats.nps.npsScore} />
        <StatCard title="Average CSAT Rating" value={`${stats.averageRating} / 5.0`} />
        <StatCard title="Promoters (% Count)" value={`${stats.nps.promotersCount} members`} />
        <StatCard title="Detractors Count" value={`${stats.nps.detractorsCount} members`} />
      </div>

      <Card title="Customer Feedback Audit Log">
        <Table columns={columns} data={feedbacks} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Record Customer Feedback"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddFeedback}>
              Submit Feedback
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddFeedback} className="space-y-3 text-xs">
          <Select
            label="Customer"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName}`,
              value: c.id,
            }))}
          />
          <Select
            label="CSAT Rating (1 to 5)"
            value={rating}
            onChange={e => setRating(Number(e.target.value))}
            options={[
              { label: '5 - Excellent', value: 5 },
              { label: '4 - Good', value: 4 },
              { label: '3 - Average', value: 3 },
              { label: '2 - Poor', value: 2 },
              { label: '1 - Terrible', value: 1 },
            ]}
          />
          <Select
            label="Feedback Category"
            value={category}
            onChange={e => setCategory(e.target.value as FeedbackCategory)}
            options={[
              { label: 'Loyalty Program', value: 'loyalty_program' },
              { label: 'Customer Service', value: 'customer_service' },
              { label: 'Product Quality', value: 'product_quality' },
              { label: 'Pricing', value: 'pricing' },
            ]}
          />
          <Input
            label="Customer Comments"
            value={comments}
            onChange={e => setComments(e.target.value)}
            required
            placeholder="Share customer feedback comments..."
          />
        </form>
      </Modal>
    </div>
  );
};
