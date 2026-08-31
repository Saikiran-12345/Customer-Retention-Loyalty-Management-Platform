import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, StatCard } from '../../common';
import { analyticsService } from '../../../services/analyticsService';
import { customerService } from '../../../services/customerService';
import { formatCurrency, formatNumber } from '../../../utils/formatters';
import { Filter, Users, DollarSign, TrendingUp } from 'lucide-react';

export const SegmentsView: React.FC = () => {
  const segments = useMemo(() => analyticsService.getSegmentDistribution(), []);
  const customers = useMemo(() => customerService.getAll(), []);

  const segmentRules = [
    { name: 'NEW', rule: 'Registered within last 30 days with 1 purchase', badge: 'info' },
    { name: 'REGULAR', rule: '2-4 purchases with consistent activity', badge: 'default' },
    { name: 'LOYAL', rule: '5+ purchases or >$1,000 total spend', badge: 'primary' },
    { name: 'VIP', rule: '10+ purchases or >$3,000 spend (Diamond/Platinum)', badge: 'warning' },
    { name: 'AT RISK', rule: 'No purchase in >60 days with decreasing activity', badge: 'danger' },
    { name: 'INACTIVE', rule: 'No purchase in >120 days or churn risk >80%', badge: 'danger' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Segments"
        subtitle="Rule-based cohort segmentation to tailor retention strategies and marketing offers."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {segments.map(seg => (
          <Card key={seg.segmentName} className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{seg.segmentName}</span>
              <Badge variant="primary" size="sm">
                {seg.percentage}% of Total
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-slate-400 block text-[10px]">MEMBERS</span>
                <span className="font-bold text-slate-900 dark:text-white">{seg.customerCount}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">AVG LTV</span>
                <span className="font-bold text-emerald-600">{formatCurrency(seg.averageLtv)}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Segmentation Rules Engine Definitions">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {segmentRules.map(sr => (
            <div key={sr.name} className="py-3 flex justify-between items-center text-xs">
              <div className="flex items-center gap-3">
                <Badge variant={sr.badge as any} size="sm">
                  {sr.name}
                </Badge>
                <span className="text-slate-600 dark:text-slate-300 font-medium">{sr.rule}</span>
              </div>
              <span className="text-slate-400 text-[11px]">Auto-Evaluated</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
