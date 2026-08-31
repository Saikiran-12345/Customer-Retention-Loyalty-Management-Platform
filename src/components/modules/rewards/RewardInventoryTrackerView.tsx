import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { loyaltyService } from '../../../services/loyaltyService';
import { Reward } from '../../../types';
import { useNotifications } from '../../../hooks';
import { Package, AlertCircle, RefreshCw } from 'lucide-react';

export const RewardInventoryTrackerView: React.FC = () => {
  const { addToast } = useNotifications();
  const rewards = useMemo(() => loyaltyService.getRewards(), []);

  const handleRestock = (title: string) => {
    addToast('success', 'Stock Replenished', `Restocked inventory for reward "${title}".`);
  };

  const columns = [
    {
      key: 'title',
      header: 'Reward Item',
      sortable: true,
      cell: (row: Reward) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.title}</span>
          <span className="text-[11px] text-slate-400">{row.category.replace('_', ' ').toUpperCase()}</span>
        </div>
      ),
    },
    {
      key: 'stockQuantity',
      header: 'Stock Level',
      align: 'center' as const,
      cell: (row: Reward) => (
        <Badge
          variant={row.stockQuantity === -1 ? 'primary' : row.stockQuantity > 10 ? 'success' : 'danger'}
          size="sm"
        >
          {row.stockQuantity === -1 ? 'UNLIMITED' : `${row.stockQuantity} IN STOCK`}
        </Badge>
      ),
    },
    {
      key: 'timesRedeemed',
      header: 'Total Redemptions',
      align: 'right' as const,
      cell: (row: Reward) => <span className="font-bold text-indigo-600">{row.timesRedeemed} times</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: Reward) =>
        row.stockQuantity !== -1 ? (
          <Button variant="outline" size="sm" onClick={() => handleRestock(row.title)}>
            Restock +50
          </Button>
        ) : (
          <span className="text-xs text-slate-400">N/A</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Reward Inventory & Stock Tracker" subtitle="Monitor remaining physical and digital reward inventory stock levels." />
      <Card title="Reward Stock Inventory Audit Table">
        <Table columns={columns} data={rewards} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
