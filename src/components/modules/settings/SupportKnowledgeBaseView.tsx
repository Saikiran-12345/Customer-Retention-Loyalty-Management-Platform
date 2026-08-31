import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { supportKnowledgeBaseService, KbArticleItem } from '../../../services/supportKnowledgeBaseService';
import { useNotifications, useModal } from '../../../hooks';
import { BookOpen, Plus, ThumbsUp, Eye } from 'lucide-react';

export const SupportKnowledgeBaseView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const articles = useMemo(() => supportKnowledgeBaseService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [articleTitle, setArticleTitle] = useState('');
  const [category, setCategory] = useState<KbArticleItem['category']>('loyalty_points');

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleTitle.trim()) return;

    supportKnowledgeBaseService.createArticle({
      articleTitle: articleTitle.trim(),
      category,
      isPublished: true,
    });

    addToast('success', 'Article Published', `Added KB FAQ article "${articleTitle}".`);
    addModal.close();
    setArticleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'articleTitle',
      header: 'Knowledge Base FAQ Article',
      sortable: true,
      cell: (row: KbArticleItem) => <span className="font-bold text-slate-900 dark:text-white">{row.articleTitle}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: KbArticleItem) => (
        <Badge variant="primary" size="sm">
          {row.category.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'viewCount',
      header: 'Total Views',
      align: 'center' as const,
      cell: (row: KbArticleItem) => <span className="font-bold font-mono text-indigo-600">{row.viewCount} views</span>,
    },
    {
      key: 'helpfulVotesCount',
      header: 'Helpful Votes',
      align: 'right' as const,
      cell: (row: KbArticleItem) => <span className="font-bold font-mono text-emerald-600">👍 {row.helpfulVotesCount}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Ticket Knowledge Base & FAQ Self-Service Registry"
        subtitle="Manage customer self-service help articles, view counts, helpful votes, and support category tags."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New KB Article
          </Button>
        }
      />

      <Card title="Published Knowledge Base Articles Table">
        <Table columns={columns} data={articles} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Knowledge Base Article"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateArticle}>
              Publish Article
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateArticle} className="space-y-3 text-xs">
          <Input label="Article FAQ Title" value={articleTitle} onChange={e => setArticleTitle(e.target.value)} required />
          <Select
            label="Category"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'Loyalty Points & Multipliers', value: 'loyalty_points' },
              { label: 'Tier Membership Benefits', value: 'tier_benefits' },
              { label: 'Orders & Shipping Delivery', value: 'orders_shipping' },
              { label: 'Refunds & Returns', value: 'refunds_returns' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
