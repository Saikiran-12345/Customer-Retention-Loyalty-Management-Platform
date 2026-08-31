import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportCallTranscriptService, CallTranscriptRecord } from '../../../services/supportCallTranscriptService';
import { Phone, Headset, Sparkles, AlertCircle } from 'lucide-react';

export const SupportCallTranscriptView: React.FC = () => {
  const transcripts = useMemo(() => supportCallTranscriptService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Call Account',
      sortable: true,
      cell: (row: CallTranscriptRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'callDurationSeconds',
      header: 'Call Duration',
      align: 'center' as const,
      cell: (row: CallTranscriptRecord) => (
        <span className="font-mono text-xs text-indigo-600 font-bold">
          {Math.floor(row.callDurationSeconds / 60)}m {row.callDurationSeconds % 60}s
        </span>
      ),
    },
    {
      key: 'sentimentTone',
      header: 'AI Voice Sentiment',
      cell: (row: CallTranscriptRecord) => (
        <Badge variant={row.sentimentTone === 'Positive' ? 'success' : row.sentimentTone === 'Frustrated Detractor' ? 'danger' : 'warning'} size="sm">
          {row.sentimentTone}
        </Badge>
      ),
    },
    {
      key: 'keyIssuesIdentified',
      header: 'Extracted Call Topics',
      cell: (row: CallTranscriptRecord) => (
        <div className="flex flex-wrap gap-1">
          {row.keyIssuesIdentified.map(issue => (
            <span key={issue} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-mono">
              {issue}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'assignedAgent',
      header: 'Support Agent',
      align: 'right' as const,
      cell: (row: CallTranscriptRecord) => <span className="font-mono text-xs text-slate-500">{row.assignedAgent}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Support Voice Call Recording Transcripts & Sentiment Audit"
        subtitle="Audit support call durations, NLP voice sentiment tones, extracted call topics, and agent assignments."
      />

      <Card title="Support Voice Call Transcripts Table">
        <Table columns={columns} data={transcripts} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
