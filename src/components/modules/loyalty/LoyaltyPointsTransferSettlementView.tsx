import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointsTransferSettlementService, PointsSettlementItem } from '../../../services/loyaltyPointsTransferSettlementService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, Coins, CheckCircle2 } from 'lucide-react';

export const LoyaltyPointsTransferSettlementView: React.FC = () => {
  const settlements = useMemo(() => loyaltyPointsTransferSettlementService.getAll(), []);

  const columns = [
    {
      key: 'settlementBatchId',
      header: 'Settlement Batch Ref',
      sortable: true,
      cell: (row: PointsSettlementItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.settlementBatchId}</span>,
    },
    {
      key: 'totalTransferredPoints',
      header: 'Batch Points Volume',
      align: 'center' as const,
      cell: (row: PointsSettlementItem) => <span className="font-bold font-mono text-indigo-600">{row.totalTransferredPoints.toLocaleString()} PTS</span>,
    },
    {
      key: 'totalServiceFeeRevenueUsd',
      header: 'Service Fee Revenue ($)',
      align: 'right' as const,
      cell: (row: PointsSettlementItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalServiceFeeRevenueUsd)}</span>,
    },
    {
      key: 'settlementStatus',
      header: 'Settlement Status',
      align: 'right' as const,
      cell: (row: PointsSettlementItem) => (
        <Badge variant="success" size="sm">
          SETTLED & CLEARED
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Peer-to-Peer Points Transfer Financial Clearing & Settlement Ledger"
        subtitle="Audit batch point clearing volumes, transfer service fee revenues, and settlement timestamps."
      />

      <Card title="P2P Points Settlement Batches Table">
        <Table columns={columns} data={settlements} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
