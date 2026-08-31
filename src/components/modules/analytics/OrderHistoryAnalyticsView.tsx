import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { orderHistoryAnalyticsService } from '../../../services/orderHistoryAnalyticsService';
import { OrderBasketMetric } from '../../../utils/orderHistoryAnalyticsEngine';
import { formatCurrency } from '../../../utils/formatters';
import { ShoppingBag, DollarSign, Repeat, Package } from 'lucide-react';

export const OrderHistoryAnalyticsView: React.FC = () => {
  const metrics = useMemo(() => orderHistoryAnalyticsService.getBasketAnalytics(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: OrderBasketMetric) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'totalOrdersCount',
      header: 'Completed Orders',
      align: 'center' as const,
      cell: (row: OrderBasketMetric) => <span className="font-bold font-mono text-indigo-600">{row.totalOrdersCount} orders</span>,
    },
    {
      key: 'averageItemsPerBasket',
      header: 'Avg Items / Basket',
      align: 'center' as const,
      cell: (row: OrderBasketMetric) => <span className="font-mono text-slate-600">{row.averageItemsPerBasket} items</span>,
    },
    {
      key: 'averageOrderValueUsd',
      header: 'Average Order Value (AOV)',
      align: 'right' as const,
      cell: (row: OrderBasketMetric) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.averageOrderValueUsd)}</span>,
    },
    {
      key: 'repeatPurchaseRatePct',
      header: 'Repeat Purchase Rate',
      align: 'right' as const,
      cell: (row: OrderBasketMetric) => <span className="font-bold text-indigo-600">{row.repeatPurchaseRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Purchase Basket Analytics & Order History Patterns"
        subtitle="Analyze average order value (AOV), basket item density, repeat purchase frequencies, and product preferences."
      />

      <Card title="Customer Order Basket Analytics Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.customerCode} />
      </Card>
    </div>
  );
};
