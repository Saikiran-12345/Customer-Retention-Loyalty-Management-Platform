import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackDepartmentRoutingService, DepartmentRoutingRule } from '../../../services/feedbackDepartmentRoutingService';
import { MessageSquare, Share2, UserCheck, Clock } from 'lucide-react';

export const FeedbackDepartmentRoutingView: React.FC = () => {
  const rules = useMemo(() => feedbackDepartmentRoutingService.getAll(), []);

  const columns = [
    {
      key: 'taxonomyKeyword',
      header: 'Feedback Taxonomy Trigger Keyword',
      sortable: true,
      cell: (row: DepartmentRoutingRule) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.taxonomyKeyword}</span>,
    },
    {
      key: 'targetDepartment',
      header: 'Target Department',
      cell: (row: DepartmentRoutingRule) => <Badge variant="primary" size="sm">{row.targetDepartment}</Badge>,
    },
    {
      key: 'assignedTeamLead',
      header: 'Assigned Team Lead',
      cell: (row: DepartmentRoutingRule) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.assignedTeamLead}</span>,
    },
    {
      key: 'autoEscalationMinutes',
      header: 'Auto-Escalation SLA',
      align: 'right' as const,
      cell: (row: DepartmentRoutingRule) => <span className="font-bold font-mono text-emerald-600">{row.autoEscalationMinutes} mins</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback Department Auto-Routing & Escalation Rules Matrix"
        subtitle="Route feedback tickets to Logistics, Billing, Quality Control, or VIP Care based on keyword triggers."
      />

      <Card title="Department Routing Rules Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
