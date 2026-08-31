import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { productCategoryBundlingService, ProductBundleRule } from '../../../services/productCategoryBundlingService';
import { useNotifications, useModal } from '../../../hooks';
import { Package, Plus, Tag, Gift } from 'lucide-react';

export const ProductCategoryBundlingView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const bundles = useMemo(() => productCategoryBundlingService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [bundleTitle, setBundleTitle] = useState('');
  const [primaryCategory, setPrimaryCategory] = useState('');
  const [bundledCategory, setBundledCategory] = useState('');

  const handleCreateBundle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bundleTitle.trim()) return;

    productCategoryBundlingService.createBundle({
      bundleTitle: bundleTitle.trim(),
      primaryCategory: primaryCategory.trim() || 'Electronics',
      bundledCategory: bundledCategory.trim() || 'Accessories',
      bundleDiscountPct: 15,
      bonusPointsAwarded: 200,
      isActive: true,
    });

    addToast('success', 'Bundle Offer Created', `Saved product bundle offer "${bundleTitle}".`);
    addModal.close();
    setBundleTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'bundleTitle',
      header: 'Product Category Bundle Offer',
      sortable: true,
      cell: (row: ProductBundleRule) => <span className="font-bold text-slate-900 dark:text-white">{row.bundleTitle}</span>,
    },
    {
      key: 'primaryCategory',
      header: 'Primary + Bundled Category',
      cell: (row: ProductBundleRule) => (
        <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
          {row.primaryCategory} + {row.bundledCategory}
        </span>
      ),
    },
    {
      key: 'bundleDiscountPct',
      header: 'Bundle Discount',
      align: 'center' as const,
      cell: (row: ProductBundleRule) => <span className="font-bold font-mono text-emerald-600">{row.bundleDiscountPct}% OFF</span>,
    },
    {
      key: 'bonusPointsAwarded',
      header: 'Bonus Points',
      align: 'center' as const,
      cell: (row: ProductBundleRule) => <span className="font-mono text-indigo-600 font-bold">+{row.bonusPointsAwarded} PTS</span>,
    },
    {
      key: 'totalBundlesSold',
      header: 'Total Bundles Sold',
      align: 'right' as const,
      cell: (row: ProductBundleRule) => <span className="font-bold text-slate-900 dark:text-white">{row.totalBundlesSold}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Co-Purchase Bundling & Cross-Sell Offers"
        subtitle="Manage product bundle discount packages, co-purchase incentives, and bonus points rewards."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Bundle Offer
          </Button>
        }
      />

      <Card title="Active Product Category Bundles Table">
        <Table columns={columns} data={bundles} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Category Bundle Offer"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateBundle}>
              Save Bundle
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateBundle} className="space-y-3 text-xs">
          <Input label="Bundle Offer Title" value={bundleTitle} onChange={e => setBundleTitle(e.target.value)} required />
          <Input label="Primary Product Category" value={primaryCategory} onChange={e => setPrimaryCategory(e.target.value)} placeholder="Electronics & Audio" required />
          <Input label="Bundled Companion Category" value={bundledCategory} onChange={e => setBundledCategory(e.target.value)} placeholder="Accessories & Cables" required />
        </form>
      </Modal>
    </div>
  );
};
