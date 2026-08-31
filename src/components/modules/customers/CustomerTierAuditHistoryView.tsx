import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerTierAuditHistoryService, TierAuditRecord } from '../../../services/customerTierAuditHistoryService';
import { History, Award, UserCheck } from 'lucide-react';

export const CustomerTierAuditHistoryView: React.FC = () => {
  const records = useMemo(() => customerTierAuditHistoryService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: TierAuditRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'previousTier',
      header: 'Previous Tier',
      cell: (row: TierAuditRecord) => <Badge variant="default" size="sm">{row.previousTier}</Badge>,
    },
    {
      key: 'newTier',
      header: 'New Tier',
      cell: (row: TierAuditRecord) => <Badge variant="primary" size="sm">{row.newTier}</Badge>,
    },
    {
      key: 'changeReason',
      header: 'Reason for Change',
      cell: (row: TierAuditRecord) => (
        <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">
          {row.changeReason.replace(/_/g, ' ').toUpperCase()}
        </span>
      ),
    },
    {
      key: 'performedBy',
      header: 'Performed By',
      align: 'right' as const,
      cell: (row: TierAuditRecord) => <span className="font-mono text-slate-500">{row.performedBy}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Membership Tier Change Audit Log"
        subtitle="Complete chronological trail of all member tier upgrades, downgrades, and manual overrides."
      />

      <Card title="Tier Upgrade Audit Records Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
