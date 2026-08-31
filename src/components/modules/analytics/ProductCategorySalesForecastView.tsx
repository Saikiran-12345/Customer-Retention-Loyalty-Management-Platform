import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategorySalesForecastService } from '../../../services/productCategorySalesForecastService';
import { CategorySalesForecastPoint } from '../../../utils/productCategorySalesForecastEngine';
import { formatCurrency } from '../../../utils/formatters';
import { TrendingUp, DollarSign, Package } from 'lucide-react';

export const ProductCategorySalesForecastView: React.FC = () => {
  const forecasts = useMemo(() => productCategorySalesForecastService.getForecasts(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: CategorySalesForecastPoint) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'currentQuarterRevenueUsd',
      header: 'Current Qtr Revenue',
      align: 'right' as const,
      cell: (row: CategorySalesForecastPoint) => <span className="font-mono text-slate-500">{formatCurrency(row.currentQuarterRevenueUsd)}</span>,
    },
    {
      key: 'projectedNextQuarterRevenueUsd',
      header: 'Projected Next Qtr Revenue',
      align: 'right' as const,
      cell: (row: CategorySalesForecastPoint) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.projectedNextQuarterRevenueUsd)}</span>,
    },
    {
      key: 'growthRatePct',
      header: 'Est. Growth %',
      align: 'center' as const,
      cell: (row: CategorySalesForecastPoint) => <span className="font-bold font-mono text-indigo-600">+{row.growthRatePct}%</span>,
    },
    {
      key: 'inventoryDemandUnits',
      header: 'Forecasted Units Demand',
      align: 'right' as const,
      cell: (row: CategorySalesForecastPoint) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.inventoryDemandUnits} units</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Quarterly Sales & Inventory Demand Forecast"
        subtitle="Predict next-quarter revenue growth by catalog category and forecasted stock unit demand."
      />

      <Card title="Category Sales Growth Forecast Table">
        <Table columns={columns} data={forecasts} keyExtractor={r => r.categoryName} />
      </Card>
    </div>
  );
};
