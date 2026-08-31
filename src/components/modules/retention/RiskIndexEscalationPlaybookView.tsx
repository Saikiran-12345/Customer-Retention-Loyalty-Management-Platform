import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { riskIndexEscalationPlaybookService, ChurnEscalationTask } from '../../../services/riskIndexEscalationPlaybookService';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, CheckCircle2, UserCheck, Clock } from 'lucide-react';

export const RiskIndexEscalationPlaybookView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tasks = useMemo(() => riskIndexEscalationPlaybookService.getAll(), [refreshTrigger]);

  const handleComplete = (id: string, name: string) => {
    riskIndexEscalationPlaybookService.completeTask(id);
    addToast('success', 'Task Completed', `Completed churn mitigation outreach task for ${name}.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'At-Risk Customer Account',
      sortable: true,
      cell: (row: ChurnEscalationTask) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'riskScore',
      header: 'Churn Risk Index',
      align: 'center' as const,
      cell: (row: ChurnEscalationTask) => <span className="font-bold font-mono text-rose-600">{row.riskScore} / 100</span>,
    },
    {
      key: 'playbookActionRequired',
      header: 'Playbook Action Required',
      cell: (row: ChurnEscalationTask) => <span className="text-xs text-slate-700 dark:text-slate-300">{row.playbookActionRequired}</span>,
    },
    {
      key: 'assignedAccountManager',
      header: 'Assigned Specialist',
      cell: (row: ChurnEscalationTask) => <span className="font-mono text-xs text-slate-500">{row.assignedAccountManager}</span>,
    },
    {
      key: 'isCompleted',
      header: 'Status',
      align: 'right' as const,
      cell: (row: ChurnEscalationTask) =>
        row.isCompleted ? (
          <Badge variant="success" size="sm">
            COMPLETED
          </Badge>
        ) : (
          <Button variant="outline" size="sm" onClick={() => handleComplete(row.id, row.customerName)}>
            Complete Action
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Churn Risk Index Escalation Playbook & Specialist Task Queue"
        subtitle="Assign retention tasks to customer success specialists for high-churn-risk member accounts."
      />

      <Card title="Churn Escalation Task Queue Table">
        <Table columns={columns} data={tasks} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
