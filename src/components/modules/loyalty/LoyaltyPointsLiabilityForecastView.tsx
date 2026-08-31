import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsLiabilityForecastService, PointsLiabilityForecast } from '../../../services/loyaltyPointsLiabilityForecastService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, PieChart, Coins } from 'lucide-react';

export const LoyaltyPointsLiabilityForecastView: React.FC = () => {
  const forecasts = useMemo(() => loyaltyPointsLiabilityForecastService.getAll(), []);

  const columns = [
    {
      key: 'forecastQuarter',
      header: 'Forecast Quarter',
      sortable: true,
      cell: (row: PointsLiabilityForecast) => <span className="font-bold text-slate-900 dark:text-white">{row.forecastQuarter}</span>,
    },
    {
      key: 'totalOutstandingPointsBalance',
      header: 'Outstanding Points Balance',
      align: 'center' as const,
      cell: (row: PointsLiabilityForecast) => <span className="font-bold font-mono text-indigo-600">{row.totalOutstandingPointsBalance.toLocaleString()} PTS</span>,
    },
    {
      key: 'financialLiabilityValueUsd',
      header: 'Balance Sheet Financial Liability',
      align: 'right' as const,
      cell: (row: PointsLiabilityForecast) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.financialLiabilityValueUsd)}</span>,
    },
    {
      key: 'projectedBreakageValueUsd',
      header: 'Projected Breakage Income',
      align: 'right' as const,
      cell: (row: PointsLiabilityForecast) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.projectedBreakageValueUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Balance Sheet Loyalty Points Liability & Expiration Breakage Forecast"
        subtitle="Forecast unredeemed points balance sheet financial liabilities, expiration rates, and breakage income recognition."
      />

      <Card title="Points Liability & Breakage Forecast Table">
        <Table columns={columns} data={forecasts} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
