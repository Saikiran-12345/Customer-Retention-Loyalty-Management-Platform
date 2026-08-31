import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackTaxonomyDriverService, CsatTaxonomyDriver } from '../../../services/feedbackTaxonomyDriverService';
import { MessageSquare, Sparkles, BarChart2 } from 'lucide-react';

export const FeedbackTaxonomyDriverView: React.FC = () => {
  const drivers = useMemo(() => feedbackTaxonomyDriverService.getAll(), []);

  const columns = [
    {
      key: 'driverCategoryName',
      header: 'CSAT Feedback Driver Category',
      sortable: true,
      cell: (row: CsatTaxonomyDriver) => <span className="font-bold text-slate-900 dark:text-white">{row.driverCategoryName}</span>,
    },
    {
      key: 'csatCorrelationScore',
      header: 'CSAT Correlation Index',
      align: 'center' as const,
      cell: (row: CsatTaxonomyDriver) => <span className="font-bold font-mono text-indigo-600">r = {row.csatCorrelationScore}</span>,
    },
    {
      key: 'detractorImpactWeightPct',
      header: 'Detractor Weight',
      align: 'center' as const,
      cell: (row: CsatTaxonomyDriver) => <span className="font-bold font-mono text-rose-600">{row.detractorImpactWeightPct}%</span>,
    },
    {
      key: 'promoterImpactWeightPct',
      header: 'Promoter Weight',
      align: 'right' as const,
      cell: (row: CsatTaxonomyDriver) => <span className="font-bold font-mono text-emerald-600">{row.promoterImpactWeightPct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSAT Satisfaction Driver Taxonomy & Detractor Impact Matrix"
        subtitle="Analyze key satisfaction drivers, correlation indices (r-scores), detractor weightings, and survey volume."
      />

      <Card title="CSAT Satisfaction Driver Matrix Table">
        <Table columns={columns} data={drivers} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
