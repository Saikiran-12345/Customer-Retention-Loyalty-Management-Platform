import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignChannelConversionLedgerService, ConversionLedgerRecord } from '../../../services/campaignChannelConversionLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, ShoppingBag, ArrowRight } from 'lucide-react';

export const CampaignChannelConversionLedgerView: React.FC = () => {
  const records = useMemo(() => campaignChannelConversionLedgerService.getAll(), []);

  const columns = [
    {
      key: 'orderReferenceId',
      header: 'Order Reference ID',
      sortable: true,
      cell: (row: ConversionLedgerRecord) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.orderReferenceId}</span>
          <span className="text-[11px] text-slate-400">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'firstTouchChannel',
      header: 'First-Touch ➔ Last-Touch Path',
      cell: (row: ConversionLedgerRecord) => (
        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">
          {row.firstTouchChannel} ➔ {row.lastTouchChannel}
        </span>
      ),
    },
    {
      key: 'orderTotalUsd',
      header: 'Order Total ($)',
      align: 'right' as const,
      cell: (row: ConversionLedgerRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.orderTotalUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Touch Channel Conversion Order Attribution Ledger"
        subtitle="Audit order conversion touchpoint paths (First-Touch Channel to Converting Last-Touch Channel)."
      />

      <Card title="Order Channel Conversion Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
