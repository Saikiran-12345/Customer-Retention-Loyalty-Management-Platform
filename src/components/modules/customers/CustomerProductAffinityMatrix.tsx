import React, { useMemo } from 'react';
import { Customer, PurchaseRecord } from '../../../types';
import { Card } from '../../common/Card';
import { Table } from '../../common/Table';

export interface CustomerProductAffinityMatrixProps {
  customers: Customer[];
  purchases: PurchaseRecord[];
}

export const CustomerProductAffinityMatrix: React.FC<CustomerProductAffinityMatrixProps> = ({
  customers,
  purchases,
}) => {
  const affinityData = useMemo(() => {
    return customers.map(c => {
      const userOrders = purchases.filter(p => p.customerId === c.id);
      const catCount = new Map<string, number>();

      userOrders.forEach(o => {
        o.items.forEach(i => {
          catCount.set(i.category, (catCount.get(i.category) || 0) + i.quantity);
        });
      });

      const topCategory = Array.from(catCount.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || 'General';

      return {
        customerName: `${c.firstName} ${c.lastName}`,
        totalOrders: c.totalPurchases,
        totalItems: userOrders.reduce((sum, o) => sum + o.items.length, 0),
        topCategory,
      };
    });
  }, [customers, purchases]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: typeof affinityData[0]) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'topCategory',
      header: 'Top Product Category',
      cell: (row: typeof affinityData[0]) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{row.topCategory}</span>,
    },
    {
      key: 'totalOrders',
      header: 'Order Count',
      align: 'right' as const,
      cell: (row: typeof affinityData[0]) => <span className="font-mono">{row.totalOrders} orders</span>,
    },
    {
      key: 'totalItems',
      header: 'Total Items Bought',
      align: 'right' as const,
      cell: (row: typeof affinityData[0]) => <span className="font-mono">{row.totalItems} items</span>,
    },
  ];

  return (
    <Card title="Customer Category Purchase Affinity Matrix">
      <Table columns={columns} data={affinityData} keyExtractor={r => r.customerName} />
    </Card>
  );
};
