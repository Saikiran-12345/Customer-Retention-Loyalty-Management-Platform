import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { supportSlaBreachPredictorService, SlaBreachRiskItem } from '../../../services/supportSlaBreachPredictorService';
import { ShieldAlert, Clock, AlertTriangle, Headset } from 'lucide-react';

export const SupportSlaBreachPredictorView: React.FC = () => {
  const items = useMemo(() => supportSlaBreachPredictorService.getAll(), []);

  const columns = [
    {
      key: 'ticketId',
      header: 'Support Ticket ID',
      sortable: true,
      cell: (row: SlaBreachRiskItem) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.ticketId}</span>
          <span className="text-[11px] text-slate-400">{row.customerName} ({row.customerTier})</span>
        </div>
      ),
    },
    {
      key: 'openMinutes',
      header: 'Open SLA Duration',
      align: 'center' as const,
      cell: (row: SlaBreachRiskItem) => <span className="font-bold font-mono text-indigo-600">{row.openMinutes} / {row.maxSlaMinutesAllowed} mins</span>,
    },
    {
      key: 'breachRiskProbabilityPct',
      header: 'Breach Risk Probability',
      align: 'center' as const,
      cell: (row: SlaBreachRiskItem) => <span className="font-bold font-mono text-rose-600">{row.breachRiskProbabilityPct}%</span>,
    },
    {
      key: 'recommendedEscalationAgent',
      header: 'Escalation Agent',
      align: 'right' as const,
      cell: (row: SlaBreachRiskItem) => <span className="font-mono text-xs text-slate-500">{row.recommendedEscalationAgent}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Ticket SLA Breach Predictive Early Warning Center"
        subtitle="Predict support ticket SLA breach risks based on open duration, customer tier, and agent queue load."
      />

      <Card title="Imminent SLA Breach Risk Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
