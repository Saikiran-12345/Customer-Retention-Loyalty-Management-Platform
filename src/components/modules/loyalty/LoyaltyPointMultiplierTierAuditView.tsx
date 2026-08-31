import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointMultiplierTierAuditService, MultiplierTierAuditRecord } from '../../../services/loyaltyPointMultiplierTierAuditService';
import { ShieldCheck, Award, Zap, Coins } from 'lucide-react';

export const LoyaltyPointMultiplierTierAuditView: React.FC = () => {
  const records = useMemo(() => loyaltyPointMultiplierTierAuditService.getAll(), []);

  const columns = [
    {
      key: 'tierName',
      header: 'Loyalty Membership Tier',
      sortable: true,
      cell: (row: MultiplierTierAuditRecord) => <Badge variant="warning" size="sm">{row.tierName} TIER</Badge>,
    },
    {
      key: 'multiplierRate',
      header: 'Point Multiplier Factor',
      align: 'center' as const,
      cell: (row: MultiplierTierAuditRecord) => <span className="font-bold font-mono text-emerald-600">{row.multiplierRate}x PTS</span>,
    },
    {
      key: 'totalPointsDistributedThisMonth',
      header: 'Monthly Points Issued',
      align: 'center' as const,
      cell: (row: MultiplierTierAuditRecord) => <span className="font-mono text-indigo-600 font-bold">+{row.totalPointsDistributedThisMonth.toLocaleString()} PTS</span>,
    },
    {
      key: 'auditStatus',
      header: 'Audit Verification Status',
      align: 'right' as const,
      cell: (row: MultiplierTierAuditRecord) => (
        <Badge variant="success" size="sm">
          {row.auditStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Membership Tier Point Multiplier Audit Log & Verification Matrix"
        subtitle="Audit tier point multipliers, monthly points distributed, and admin modification history."
      />

      <Card title="Tier Multiplier Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
