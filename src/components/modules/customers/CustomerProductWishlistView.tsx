import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerProductWishlistService, CustomerWishlistItem } from '../../../services/customerProductWishlistService';
import { formatCurrency } from '../../../utils/formatters';
import { Heart, Tag, Sparkles } from 'lucide-react';

export const CustomerProductWishlistView: React.FC = () => {
  const items = useMemo(() => customerProductWishlistService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerWishlistItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'productName',
      header: 'Saved Wishlist Product',
      cell: (row: CustomerWishlistItem) => (
        <div>
          <span className="font-bold text-indigo-600 dark:text-indigo-400 block">{row.productName}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.productSku}</span>
        </div>
      ),
    },
    {
      key: 'priceUsd',
      header: 'Current Price',
      align: 'right' as const,
      cell: (row: CustomerWishlistItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{formatCurrency(row.priceUsd)}</span>,
    },
    {
      key: 'isPriceDropped',
      header: 'Price Drop Status',
      align: 'right' as const,
      cell: (row: CustomerWishlistItem) =>
        row.isPriceDropped ? (
          <Badge variant="success" size="sm">
            PRICE DROPPED
          </Badge>
        ) : (
          <span className="text-xs text-slate-400">Regular Price</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Saved Product Wishlist & Purchase Intent Vectors"
        subtitle="Audit saved wishlist items, category interests, price drop alert triggers, and high-intent items."
      />

      <Card title="Customer Wishlists Audit Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
