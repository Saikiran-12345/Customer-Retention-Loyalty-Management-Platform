import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerRFMClusteringService } from '../../../services/customerRFMClusteringService';
import { RFMClusterProfile } from '../../../utils/customerRFMClusteringEngine';
import { formatCurrency } from '../../../utils/formatters';
import { PieChart, Sparkles, Target } from 'lucide-react';

export const CustomerRFMClusterView: React.FC = () => {
  const clusters = useMemo(() => customerRFMClusteringService.getClusterProfiles(), []);

  const columns = [
    {
      key: 'clusterName',
      header: 'RFM Cluster Segment Name',
      sortable: true,
      cell: (row: RFMClusterProfile) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.clusterName}</span>
          <span className="text-[11px] text-slate-400">{row.recommendedMarketingAction}</span>
        </div>
      ),
    },
    {
      key: 'memberCount',
      header: 'Cluster Size',
      align: 'center' as const,
      cell: (row: RFMClusterProfile) => <span className="font-bold font-mono text-indigo-600">{row.memberCount} members</span>,
    },
    {
      key: 'averageRecencyDays',
      header: 'Avg Recency',
      align: 'right' as const,
      cell: (row: RFMClusterProfile) => <span className="font-mono text-slate-500">{row.averageRecencyDays} days</span>,
    },
    {
      key: 'averageFrequency',
      header: 'Avg Orders',
      align: 'right' as const,
      cell: (row: RFMClusterProfile) => <span className="font-mono text-slate-500">{row.averageFrequency} orders</span>,
    },
    {
      key: 'averageSpend',
      header: 'Avg Spend',
      align: 'right' as const,
      cell: (row: RFMClusterProfile) => <span className="font-bold text-emerald-600">{formatCurrency(row.averageSpend)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer RFM 5-Cluster Machine Learning Segmentation"
        subtitle="K-Means style RFM clustering into Champions, Loyal High Value, Promising New, At-Risk Declining, and Lost Dormant accounts."
      />
      <Card title="RFM 5-Cluster Segment Profiles Table">
        <Table columns={columns} data={clusters} keyExtractor={r => r.clusterId} />
      </Card>
    </div>
  );
};
