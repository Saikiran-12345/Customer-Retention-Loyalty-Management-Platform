import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { csatTaxonomyCategoryService, CSATDriverCategoryNode } from '../../../services/csatTaxonomyCategoryService';
import { useNotifications, useModal } from '../../../hooks';
import { Tags, Plus, Smile, Frown } from 'lucide-react';

export const CSATTaxonomyCategoryView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const categories = useMemo(() => csatTaxonomyCategoryService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');
  const [sentimentTone, setSentimentTone] = useState<CSATDriverCategoryNode['sentimentTone']>('positive');
  const [impactWeight, setImpactWeight] = useState(8);
  const [keywordsStr, setKeywordsStr] = useState('quality, durable, premium');

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    csatTaxonomyCategoryService.createCategory({
      categoryName: categoryName.trim(),
      description: description.trim(),
      sentimentTone,
      impactWeight: Number(impactWeight),
      keywords: keywordsStr.split(',').map(k => k.trim()).filter(Boolean),
      isActive: true,
    });

    addToast('success', 'CSAT Category Saved', `Saved feedback driver category "${categoryName}".`);
    addModal.close();
    setCategoryName('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'categoryName',
      header: 'CSAT Driver Category',
      sortable: true,
      cell: (row: CSATDriverCategoryNode) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.categoryName}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'sentimentTone',
      header: 'Sentiment Tone',
      cell: (row: CSATDriverCategoryNode) => (
        <Badge variant={row.sentimentTone === 'positive' ? 'success' : row.sentimentTone === 'negative' ? 'danger' : 'warning'} size="sm">
          {row.sentimentTone.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'impactWeight',
      header: 'CSAT Impact Score',
      align: 'center' as const,
      cell: (row: CSATDriverCategoryNode) => <span className="font-bold font-mono text-indigo-600">{row.impactWeight} / 10</span>,
    },
    {
      key: 'keywords',
      header: 'Tracked Keywords',
      cell: (row: CSATDriverCategoryNode) => (
        <div className="flex flex-wrap gap-1">
          {row.keywords.map(kw => (
            <span key={kw} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-mono">
              {kw}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback CSAT & NPS Driver Taxonomy"
        subtitle="Categorize survey driver keywords into positive promoters, neutral friction, and negative detractor categories."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New CSAT Driver Category
          </Button>
        }
      />

      <Card title="CSAT Driver Taxonomy Audit Table">
        <Table columns={columns} data={categories} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create CSAT Driver Taxonomy Category"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateCategory}>
              Save Category
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateCategory} className="space-y-3 text-xs">
          <Input label="Category Display Name" value={categoryName} onChange={e => setCategoryName(e.target.value)} required />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Select
            label="Sentiment Tone Classification"
            value={sentimentTone}
            onChange={e => setSentimentTone(e.target.value as any)}
            options={[
              { label: 'Positive Promoter Sentiment', value: 'positive' },
              { label: 'Neutral Passive Sentiment', value: 'neutral' },
              { label: 'Negative Detractor Friction', value: 'negative' },
            ]}
          />
          <Input
            label="Impact Weight Score (1 - 10)"
            type="number"
            value={impactWeight}
            onChange={e => setImpactWeight(Number(e.target.value))}
            required
          />
          <Input
            label="Keywords (comma separated)"
            value={keywordsStr}
            onChange={e => setKeywordsStr(e.target.value)}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
