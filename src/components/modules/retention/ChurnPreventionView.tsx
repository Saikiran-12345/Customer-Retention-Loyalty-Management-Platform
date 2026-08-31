import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { churnPreventionService } from '../../../services/churnPreventionService';
import { customerService } from '../../../services/customerService';
import { matchCustomerRetentionInterventions, CustomerChurnIntervention } from '../../../utils/churnPreventionEngine';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, Send, Zap } from 'lucide-react';

export const ChurnPreventionView: React.FC = () => {
  const { addToast } = useNotifications();
  const playbooks = useMemo(() => churnPreventionService.getAll(), []);
  const customers = useMemo(() => customerService.getAll(), []);

  const interventions = useMemo(() => {
    return matchCustomerRetentionInterventions(customers, playbooks);
  }, [customers, playbooks]);

  const handleDispatchIntervention = (customerName: string, title: string) => {
    addToast('success', 'Intervention Dispatched', `Triggered playbook "${title}" for ${customerName}.`);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerChurnIntervention) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.recommendedPlaybookTitle}</span>
        </div>
      ),
    },
    {
      key: 'churnRiskScore',
      header: 'Risk Score',
      align: 'center' as const,
      cell: (row: CustomerChurnIntervention) => (
        <span className={`font-bold font-mono ${row.churnRiskScore >= 70 ? 'text-rose-600' : 'text-amber-600'}`}>
          {row.churnRiskScore} / 100
        </span>
      ),
    },
    {
      key: 'riskCategory',
      header: 'Risk Level',
      cell: (row: CustomerChurnIntervention) => (
        <Badge variant={row.riskCategory === 'High Risk' ? 'danger' : row.riskCategory === 'Medium Risk' ? 'warning' : 'success'} size="sm">
          {row.riskCategory}
        </Badge>
      ),
    },
    {
      key: 'incentiveOffer',
      header: 'Incentive Offer',
      align: 'right' as const,
      cell: (row: CustomerChurnIntervention) => <span className="font-mono text-slate-500">{row.incentiveOffer}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: CustomerChurnIntervention) => (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Send className="w-3.5 h-3.5" />}
          onClick={() => handleDispatchIntervention(row.customerName, row.recommendedPlaybookTitle)}
        >
          Trigger Playbook
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Churn Risk Interventions & Retention Playbooks"
        subtitle="Automated decision tree interventions matching high-risk members with tailored win-back discounts and agent calls."
      />

      <Card title="Customer Churn Mitigation Playbook Table">
        <Table columns={columns} data={interventions} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
