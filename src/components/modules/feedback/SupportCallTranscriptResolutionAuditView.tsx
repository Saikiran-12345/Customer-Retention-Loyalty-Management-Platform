import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportCallTranscriptResolutionAuditService, CallResolutionAuditRecord } from '../../../services/supportCallTranscriptResolutionAuditService';
import { Phone, UserCheck, Clock, Star } from 'lucide-react';

export const SupportCallTranscriptResolutionAuditView: React.FC = () => {
  const records = useMemo(() => supportCallTranscriptResolutionAuditService.getAll(), []);

  const columns = [
    {
      key: 'callLogId',
      header: 'Call Log ID',
      sortable: true,
      cell: (row: CallResolutionAuditRecord) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.callLogId}</span>
          <span className="text-[11px] text-slate-400">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'supportAgentName',
      header: 'Support Agent',
      cell: (row: CallResolutionAuditRecord) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.supportAgentName}</span>,
    },
    {
      key: 'callDurationMinutes',
      header: 'Call Duration',
      align: 'center' as const,
      cell: (row: CallResolutionAuditRecord) => <span className="font-mono text-slate-500">{row.callDurationMinutes} mins</span>,
    },
    {
      key: 'customerCsatRatingScore',
      header: 'CSAT Score',
      align: 'center' as const,
      cell: (row: CallResolutionAuditRecord) => <span className="font-bold font-mono text-emerald-600">{row.customerCsatRatingScore} / 5 ⭐</span>,
    },
    {
      key: 'resolutionStatus',
      header: 'First Call Resolution Status',
      align: 'right' as const,
      cell: (row: CallResolutionAuditRecord) => (
        <Badge variant="success" size="sm">
          {row.resolutionStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support Call Transcript First-Call Resolution Audit Ledger"
        subtitle="Audit customer support call durations, agent handlers, CSAT scores, and first-call resolution rates."
      />

      <Card title="Call Resolution Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
