import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { npsSurveyRecoveryWorkflowService, NpsRecoveryWorkflowAction } from '../../../services/npsSurveyRecoveryWorkflowService';
import { useNotifications } from '../../../hooks';
import { HeartHandshake, CheckCircle2, UserCheck, MessageSquare } from 'lucide-react';

export const NpsSurveyRecoveryWorkflowView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const workflows = useMemo(() => npsSurveyRecoveryWorkflowService.getAll(), [refreshTrigger]);

  const handleResolve = (id: string, name: string) => {
    npsSurveyRecoveryWorkflowService.resolveWorkflow(id);
    addToast('success', 'Detractor Recovered', `Marked ${name} as successfully retained promoter!`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Detractor Customer Account',
      sortable: true,
      cell: (row: NpsRecoveryWorkflowAction) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'npsScoreGiven',
      header: 'NPS Rating',
      align: 'center' as const,
      cell: (row: NpsRecoveryWorkflowAction) => <span className="font-bold font-mono text-rose-600">{row.npsScoreGiven} / 10</span>,
    },
    {
      key: 'detractorFeedbackComments',
      header: 'Detractor Feedback Comments',
      cell: (row: NpsRecoveryWorkflowAction) => <span className="text-xs text-slate-700 dark:text-slate-300 font-mono">{row.detractorFeedbackComments}</span>,
    },
    {
      key: 'recoveryVoucherCode',
      header: 'Apology Voucher',
      align: 'center' as const,
      cell: (row: NpsRecoveryWorkflowAction) => <span className="font-mono text-xs text-indigo-600 font-bold">{row.recoveryVoucherCode}</span>,
    },
    {
      key: 'workflowStatus',
      header: 'Recovery Status',
      align: 'right' as const,
      cell: (row: NpsRecoveryWorkflowAction) =>
        row.workflowStatus === 'recovered' ? (
          <Badge variant="success" size="sm">
            RECOVERED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleResolve(row.id, row.customerName)}>
            Mark Recovered
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="NPS Detractor Recovery Action Workflow & Voucher Issuance"
        subtitle="Manage detractor recovery tickets, assigned support agents, apology voucher codes, and resolution statuses."
      />

      <Card title="NPS Detractor Recovery Workflows Table">
        <Table columns={columns} data={workflows} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
