import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { productCategoryTaxonomyService, ProductCategoryNode } from '../../../services/productCategoryTaxonomyService';
import { productCatalogService } from '../../../services/productCatalogService';
import { calculateCategoryMargins, CategoryMarginMetrics } from '../../../utils/categoryMarginCalculatorEngine';
import { useNotifications, useModal } from '../../../hooks';
import { FolderTree, Plus, DollarSign } from 'lucide-react';

export const ProductCategoryTaxonomyView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const categories = useMemo(() => productCategoryTaxonomyService.getAll(), [refreshTrigger]);
  const products = useMemo(() => productCatalogService.getAll(), []);
  const margins = useMemo(() => calculateCategoryMargins(categories, products), [categories, products]);

  const addModal = useModal();
  const [categoryName, setCategoryName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [targetGrossMarginPct, setTargetGrossMarginPct] = useState(50);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    productCategoryTaxonomyService.createCategory({
      categoryName: categoryName.trim(),
      slug: slug.trim() || categoryName.toLowerCase().replace(/\s+/g, '-'),
      description: description.trim(),
      targetGrossMarginPct: Number(targetGrossMarginPct),
      isFeatured: true,
    });

    addToast('success', 'Category Created', `Saved product category "${categoryName}".`);
    addModal.close();
    setCategoryName('');
    setSlug('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'categoryName',
      header: 'Category Node',
      sortable: true,
      cell: (row: ProductCategoryNode) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.categoryName}</span>
          <span className="font-mono text-[10px] text-slate-400">slug: {row.slug}</span>
        </div>
      ),
    },
    {
      key: 'targetGrossMarginPct',
      header: 'Target Margin',
      align: 'center' as const,
      cell: (row: ProductCategoryNode) => <span className="font-mono font-bold text-indigo-600">{row.targetGrossMarginPct}%</span>,
    },
    {
      key: 'achieved',
      header: 'Achieved Margin',
      align: 'center' as const,
      cell: (row: ProductCategoryNode) => {
        const m = margins.find(item => item.categoryId === row.id);
        return <span className="font-bold text-emerald-600 font-mono">{m ? m.achievedMarginPct : 0}%</span>;
      },
    },
    {
      key: 'status',
      header: 'Margin Health',
      align: 'right' as const,
      cell: (row: ProductCategoryNode) => {
        const m = margins.find(item => item.categoryId === row.id);
        return (
          <Badge
            variant={
              m?.marginHealthStatus === 'Exceeds Target'
                ? 'success'
                : m?.marginHealthStatus === 'Underperforming Margin'
                ? 'danger'
                : 'primary'
            }
            size="sm"
          >
            {m ? m.marginHealthStatus : 'MEETS TARGET'}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Hierarchy & Profit Margin Analysis"
        subtitle="Manage product categories, target gross margins, and achieved profit margin health metrics."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Category
          </Button>
        }
      />

      <Card title="Product Category Hierarchy & Margin Audit Table">
        <Table columns={columns} data={categories} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Product Category Node"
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
          <Input label="URL Slug Identifier (e.g. footwear)" value={slug} onChange={e => setSlug(e.target.value)} />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Input
            label="Target Gross Profit Margin (%)"
            type="number"
            value={targetGrossMarginPct}
            onChange={e => setTargetGrossMarginPct(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
