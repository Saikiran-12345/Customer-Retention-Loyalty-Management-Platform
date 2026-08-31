import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { referralLinkGeneratorService, ReferralLinkItem } from '../../../services/referralLinkGeneratorService';
import { Share2, Link, Users, Award } from 'lucide-react';

export const ReferralLinkGeneratorView: React.FC = () => {
  const links = useMemo(() => referralLinkGeneratorService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Advocate',
      sortable: true,
      cell: (row: ReferralLinkItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'referralCode',
      header: 'Unique Referral Code',
      cell: (row: ReferralLinkItem) => <span className="font-bold font-mono text-indigo-600">{row.referralCode}</span>,
    },
    {
      key: 'shareableUrl',
      header: 'Shareable Referral Link',
      cell: (row: ReferralLinkItem) => <span className="font-mono text-xs text-slate-500">{row.shareableUrl}</span>,
    },
    {
      key: 'totalClicksCount',
      header: 'Link Clicks',
      align: 'center' as const,
      cell: (row: ReferralLinkItem) => <span className="font-mono text-slate-600">{row.totalClicksCount} clicks</span>,
    },
    {
      key: 'totalConversionsCount',
      header: 'Conversions',
      align: 'center' as const,
      cell: (row: ReferralLinkItem) => <span className="font-bold font-mono text-emerald-600">{row.totalConversionsCount} sales</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Unique Referral Link & Shareable Promo Code Generator"
        subtitle="Audit member unique referral links, click counts, sales conversions, and total points earned."
      />

      <Card title="Referral Links Audit Table">
        <Table columns={columns} data={links} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
