import React, { useMemo, useState } from 'react';
import { PageHeader, Card, Table, Badge, Button, Select } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { calculateRFMScores, calculateRFMDistribution, RFMScore } from '../../../utils/customerAnalyticsEngine';
import { CustomerRFMScorecard } from './CustomerRFMScorecard';
import { Crown, Filter, Trophy, Sparkles } from 'lucide-react';

export const CustomerRFMScorecardView: React.FC = () => {
  const [selectedSegment, setSelectedSegment] = useState<string>('all');

  const customers = useMemo(() => customerService.getAll(), []);
  const purchases = useMemo(() => purchaseService.getAll(), []);

  const rfmScores = useMemo(() => calculateRFMScores(customers, purchases), [customers, purchases]);
  const distribution = useMemo(() => calculateRFMDistribution(rfmScores), [rfmScores]);

  const filteredScores = useMemo(() => {
    if (selectedSegment === 'all') return rfmScores;
    return rfmScores.filter(s => s.rfmSegmentLabel === selectedSegment);
  }, [rfmScores, selectedSegment]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: RFMScore) => (
        <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>
      ),
    },
    {
      key: 'rfmSegmentLabel',
      header: 'RFM Segment',
      cell: (row: RFMScore) => (
        <Badge
          variant={
            row.rfmSegmentLabel === 'Champions'
              ? 'warning'
              : row.rfmSegmentLabel === 'Loyal Customers'
              ? 'primary'
              : row.rfmSegmentLabel === 'At Risk'
              ? 'danger'
              : 'default'
          }
          size="sm"
        >
          {row.rfmSegmentLabel}
        </Badge>
      ),
    },
    {
      key: 'recencyScore',
      header: 'Recency (R)',
      align: 'center' as const,
      cell: (row: RFMScore) => <span className="font-bold text-indigo-600 font-mono">{row.recencyScore} / 5</span>,
    },
    {
      key: 'frequencyScore',
      header: 'Frequency (F)',
      align: 'center' as const,
      cell: (row: RFMScore) => <span className="font-bold text-emerald-600 font-mono">{row.frequencyScore} / 5</span>,
    },
    {
      key: 'monetaryScore',
      header: 'Monetary (M)',
      align: 'center' as const,
      cell: (row: RFMScore) => <span className="font-bold text-amber-600 font-mono">{row.monetaryScore} / 5</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="RFM Customer Segmentation Matrix"
        subtitle="Rank customers by Recency, Frequency, and Monetary scores to identify Champions, At-Risk, and Hibernating accounts."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <Card className="p-3 bg-amber-50/50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
          <span className="text-amber-800 dark:text-amber-300 font-bold block">CHAMPIONS</span>
          <span className="text-xl font-extrabold text-amber-900 dark:text-amber-100">{distribution.championsCount}</span>
        </Card>
        <Card className="p-3 bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800">
          <span className="text-indigo-800 dark:text-indigo-300 font-bold block">LOYAL CUSTOMERS</span>
          <span className="text-xl font-extrabold text-indigo-900 dark:text-indigo-100">{distribution.loyalCount}</span>
        </Card>
        <Card className="p-3 bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800">
          <span className="text-rose-800 dark:text-rose-300 font-bold block">AT RISK</span>
          <span className="text-xl font-extrabold text-rose-900 dark:text-rose-100">{distribution.atRiskCount}</span>
        </Card>
        <Card className="p-3 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700">
          <span className="text-slate-700 dark:text-slate-300 font-bold block">HIBERNATING / LOST</span>
          <span className="text-xl font-extrabold text-slate-900 dark:text-white">{distribution.hibernatingCount + distribution.lostCount}</span>
        </Card>
      </div>

      <Card
        title="RFM Member Ranking Table"
        action={
          <Select
            value={selectedSegment}
            onChange={e => setSelectedSegment(e.target.value as string)}
            options={[
              { label: 'All RFM Segments', value: 'all' },
              { label: 'Champions', value: 'Champions' },
              { label: 'Loyal Customers', value: 'Loyal Customers' },
              { label: 'Recent Customers', value: 'Recent Customers' },
              { label: 'At Risk', value: 'At Risk' },
              { label: 'Hibernating', value: 'Hibernating' },
            ]}
          />
        }
      >
        <Table columns={columns} data={filteredScores} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
