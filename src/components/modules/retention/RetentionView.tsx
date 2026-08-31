import React, { useMemo, useState } from 'react';
import { PageHeader, Card, Table, Button, Badge, ProgressBar } from '../../common';
import { retentionService } from '../../../services/retentionService';
import { followupService } from '../../../services/followupService';
import { CustomerRetentionProfile } from '../../../types';
import { useNotifications } from '../../../hooks';
import { UserCheck, AlertTriangle, PhoneCall, Mail, ShieldAlert } from 'lucide-react';

export const RetentionView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const profiles = useMemo(() => retentionService.getAllRetentionProfiles(), [refreshTrigger]);
  const overviewStats = useMemo(() => retentionService.getOverviewStats(), [refreshTrigger]);
  const cohortData = useMemo(() => retentionService.getCohortData(), []);

  const handleCreateWinbackFollowup = (profile: CustomerRetentionProfile) => {
    followupService.create({
      customerId: profile.customerId,
      customerName: profile.customerName,
      customerPhone: profile.phone,
      customerEmail: profile.email,
      title: `Win-Back Outreach: ${profile.customerName}`,
      description: `Targeted outreach for critical churn risk (${profile.churnRiskScore}/100). ${profile.suggestedAction}`,
      channel: 'phone_call',
      priority: 'urgent',
      scheduledDate: new Date().toISOString().split('T')[0],
      assignedUser: 'Sarah Jenkins',
    });

    addToast('success', 'Follow-up Created', `Scheduled urgent winback outreach task for ${profile.customerName}`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: CustomerRetentionProfile) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>
          <span className="text-[11px] text-slate-400 block">{row.email}</span>
        </div>
      ),
    },
    {
      key: 'churnRiskLevel',
      header: 'Risk Level',
      sortable: true,
      cell: (row: CustomerRetentionProfile) => (
        <Badge
          variant={
            row.churnRiskLevel === 'critical'
              ? 'danger'
              : row.churnRiskLevel === 'high'
              ? 'warning'
              : 'default'
          }
          size="sm"
        >
          {row.churnRiskLevel.toUpperCase()} ({row.churnRiskScore}/100)
        </Badge>
      ),
    },
    {
      key: 'daysSinceLastPurchase',
      header: 'Inactivity',
      sortable: true,
      align: 'right' as const,
      cell: (row: CustomerRetentionProfile) => (
        <span className="font-medium text-slate-700 dark:text-slate-300">{row.daysSinceLastPurchase} days</span>
      ),
    },
    {
      key: 'suggestedAction',
      header: 'Recommended Retention Action',
      cell: (row: CustomerRetentionProfile) => <span className="text-xs text-slate-600 dark:text-slate-400">{row.suggestedAction}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: CustomerRetentionProfile) => (
        <Button
          variant="outline"
          size="sm"
          leftIcon={<PhoneCall className="w-3.5 h-3.5" />}
          onClick={() => handleCreateWinbackFollowup(row)}
        >
          Schedule Outreach
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Retention & Churn Risk Analytics"
        subtitle="Identify inactive customers early, calculate cohort retention, and trigger automated win-back actions."
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">RETENTION RATE</span>
          <span className="text-2xl font-bold text-emerald-600">{overviewStats.retentionRate}%</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">CHURN RATE</span>
          <span className="text-2xl font-bold text-rose-600">{overviewStats.churnRate}%</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">AT RISK CUSTOMERS</span>
          <span className="text-2xl font-bold text-amber-600">{overviewStats.atRiskCustomersCount}</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">CRITICAL RISK COUNT</span>
          <span className="text-2xl font-bold text-rose-700">{overviewStats.criticalRiskCount}</span>
        </Card>
      </div>

      <Card title="At-Risk Customer Churn Matrix" subtitle="Customers ranked by churn probability and inactivity days">
        <Table columns={columns} data={profiles} keyExtractor={r => r.customerId} />
      </Card>

      {/* Cohort Matrix Table */}
      <Card title="Monthly Customer Cohort Retention Matrix" subtitle="Percentage of customers making repeat orders in subsequent months (M0 - M6)">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-[10px] uppercase font-bold text-slate-500">
              <tr>
                <th className="p-2.5">Cohort</th>
                <th className="p-2.5 text-right">Size</th>
                <th className="p-2.5 text-center">M0</th>
                <th className="p-2.5 text-center">M1</th>
                <th className="p-2.5 text-center">M2</th>
                <th className="p-2.5 text-center">M3</th>
                <th className="p-2.5 text-center">M4</th>
                <th className="p-2.5 text-center">M5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {cohortData.map(c => (
                <tr key={c.cohortMonth}>
                  <td className="p-2.5 font-bold font-sans">{c.cohortMonth}</td>
                  <td className="p-2.5 text-right">{c.initialCount}</td>
                  {c.retentionByMonth.slice(0, 6).map((val, i) => (
                    <td key={i} className="p-2.5 text-center">
                      <span className={`px-2 py-0.5 rounded font-bold ${val >= 80 ? 'bg-emerald-100 text-emerald-800' : val >= 65 ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800'}`}>
                        {val}%
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
