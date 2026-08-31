import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { influencerAffiliateService, InfluencerPartner } from '../../../services/influencerAffiliateService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Users, DollarSign, Award } from 'lucide-react';

export const InfluencerAffiliateView: React.FC = () => {
  const partners = useMemo(() => influencerAffiliateService.getAll(), []);

  const columns = [
    {
      key: 'influencerName',
      header: 'Influencer Partner Name',
      sortable: true,
      cell: (row: InfluencerPartner) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.influencerName}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.socialHandle}</span>
        </div>
      ),
    },
    {
      key: 'promoCode',
      header: 'Promo Discount Code',
      cell: (row: InfluencerPartner) => <span className="font-bold font-mono text-indigo-600">{row.promoCode}</span>,
    },
    {
      key: 'commissionRatePct',
      header: 'Commission Rate',
      align: 'center' as const,
      cell: (row: InfluencerPartner) => <span className="font-mono text-slate-600">{row.commissionRatePct}%</span>,
    },
    {
      key: 'totalOrdersDrivenCount',
      header: 'Orders Driven',
      align: 'center' as const,
      cell: (row: InfluencerPartner) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.totalOrdersDrivenCount} orders</span>,
    },
    {
      key: 'totalAttributedRevenueUsd',
      header: 'Attributed Revenue',
      align: 'right' as const,
      cell: (row: InfluencerPartner) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalAttributedRevenueUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Social Influencer Loyalty & Affiliate Commission Partnership Matrix"
        subtitle="Manage brand ambassador partners, custom promo codes, order attribution, and commission settlements."
      />

      <Card title="Influencer Affiliate Partners Table">
        <Table columns={columns} data={partners} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
