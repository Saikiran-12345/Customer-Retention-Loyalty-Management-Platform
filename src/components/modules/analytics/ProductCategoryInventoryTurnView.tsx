import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryInventoryTurnService, CategoryInventoryTurnItem } from '../../../services/productCategoryInventoryTurnService';
import { Package, RefreshCw, Award, Activity } from 'lucide-react';

export const ProductCategoryInventoryTurnView: React.FC = () => {
  const turns = useMemo(() => productCategoryInventoryTurnService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryInventoryTurnItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'annualInventoryTurns',
      header: 'Annual Inventory Turnover Rate',
      align: 'center' as const,
      cell: (row: CategoryInventoryTurnItem) => <span className="font-bold font-mono text-indigo-600">{row.annualInventoryTurns} turns/yr</span>,
    },
    {
      key: 'averageDaysToSellInventory',
      header: 'Avg Days to Sell Stock',
      align: 'center' as const,
      cell: (row: CategoryInventoryTurnItem) => <span className="font-mono text-slate-600">{row.averageDaysToSellInventory} days</span>,
    },
    {
      key: 'turnoverEfficiencyGrade',
      header: 'Efficiency Grade',
      align: 'right' as const,
      cell: (row: CategoryInventoryTurnItem) => (
        <Badge variant="success" size="sm">
          GRADE {row.turnoverEfficiencyGrade}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Inventory Turnover Velocity & Sell-Through Matrix"
        subtitle="Audit annual inventory turns per year, average days to sell stock, and turnover efficiency grades."
      />

      <Card title="Inventory Turnover Velocity Table">
        <Table columns={columns} data={turns} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
