import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyTopupBonusPromotionService, TopupBonusPromotion } from '../../../services/loyaltyTopupBonusPromotionService';
import { formatCurrency } from '../../../utils/formatters';
import { Coins, Zap, DollarSign } from 'lucide-react';

export const LoyaltyTopupBonusPromotionView: React.FC = () => {
  const promotions = useMemo(() => loyaltyTopupBonusPromotionService.getAll(), []);

  const columns = [
    {
      key: 'promotionTitle',
      header: 'Points Top-Up Bonus Package',
      sortable: true,
      cell: (row: TopupBonusPromotion) => <span className="font-bold text-slate-900 dark:text-white">{row.promotionTitle}</span>,
    },
    {
      key: 'minPointsPurchasePackage',
      header: 'Package Points',
      align: 'center' as const,
      cell: (row: TopupBonusPromotion) => <span className="font-bold font-mono text-indigo-600">{row.minPointsPurchasePackage.toLocaleString()} PTS</span>,
    },
    {
      key: 'bonusPointsPct',
      header: 'Bonus Points %',
      align: 'center' as const,
      cell: (row: TopupBonusPromotion) => <span className="font-bold font-mono text-emerald-600">+{row.bonusPointsPct}% EXTRA</span>,
    },
    {
      key: 'totalPackagesPurchasedCount',
      header: 'Purchased Count',
      align: 'center' as const,
      cell: (row: TopupBonusPromotion) => <span className="font-mono text-slate-600">{row.totalPackagesPurchasedCount} packs</span>,
    },
    {
      key: 'grossRevenueUsd',
      header: 'Top-Up Revenue',
      align: 'right' as const,
      cell: (row: TopupBonusPromotion) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.grossRevenueUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Cash Top-Up Bonus Promotion Packages"
        subtitle="Manage point top-up purchase packages, percentage bonus points incentives, and revenue totals."
      />

      <Card title="Points Top-Up Promotions Table">
        <Table columns={columns} data={promotions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
