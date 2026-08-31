import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { omnichannelTouchpointAttributionService, TouchpointAttributionItem } from '../../../services/omnichannelTouchpointAttributionService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Sliders, DollarSign, BarChart2 } from 'lucide-react';

export const OmnichannelTouchpointAttributionView: React.FC = () => {
  const attributions = useMemo(() => omnichannelTouchpointAttributionService.getAll(), []);

  const columns = [
    {
      key: 'interactionChannel',
      header: 'Interaction Channel',
      sortable: true,
      cell: (row: TouchpointAttributionItem) => <span className="font-bold text-slate-900 dark:text-white">{row.interactionChannel}</span>,
    },
    {
      key: 'firstTouchAttributedRevenueUsd',
      header: 'First-Touch Revenue',
      align: 'right' as const,
      cell: (row: TouchpointAttributionItem) => <span className="font-mono text-slate-500">{formatCurrency(row.firstTouchAttributedRevenueUsd)}</span>,
    },
    {
      key: 'lastTouchAttributedRevenueUsd',
      header: 'Last-Touch Revenue',
      align: 'right' as const,
      cell: (row: TouchpointAttributionItem) => <span className="font-mono text-indigo-600 font-bold">{formatCurrency(row.lastTouchAttributedRevenueUsd)}</span>,
    },
    {
      key: 'uShapedAttributedRevenueUsd',
      header: 'U-Shaped Multi-Touch ($)',
      align: 'right' as const,
      cell: (row: TouchpointAttributionItem) => <span className="font-extrabold font-mono text-emerald-600">{formatCurrency(row.uShapedAttributedRevenueUsd)}</span>,
    },
    {
      key: 'totalConversionsCount',
      header: 'Conversions',
      align: 'center' as const,
      cell: (row: TouchpointAttributionItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.totalConversionsCount}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Touchpoint Multi-Model Revenue Attribution Comparison Matrix"
        subtitle="Compare dollar revenue attributions across First-Touch, Last-Touch, Linear, and U-Shaped multi-touch models."
      />

      <Card title="Touchpoint Attribution Matrix Table">
        <Table columns={columns} data={attributions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
