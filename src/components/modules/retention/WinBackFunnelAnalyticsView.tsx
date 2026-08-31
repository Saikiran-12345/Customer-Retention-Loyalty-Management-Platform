import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, ProgressBar } from '../../common';
import { campaignService } from '../../../services/campaignService';
import { calculateCampaignFunnel, CampaignFunnelReport } from '../../../utils/campaignFunnelCalculator';
import { formatCurrency } from '../../../utils/formatters';

export const WinBackFunnelAnalyticsView: React.FC = () => {
  const campaigns = useMemo(() => campaignService.getAll(), []);
  const winbackCampaign = campaigns.find(c => c.type === 'win_back') || campaigns[0];

  const funnelReport = useMemo(() => {
    return winbackCampaign ? calculateCampaignFunnel(winbackCampaign) : null;
  }, [winbackCampaign]);

  if (!funnelReport) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Win-Back Conversion Funnel Analytics"
        subtitle="Stage-by-stage marketing funnel conversion efficiency and dropoff statistics."
      />

      <div className="grid grid-cols-3 gap-4 text-xs">
        <Card className="p-3">
          <span className="text-slate-400 block">OVERALL CONVERSION RATE</span>
          <span className="text-xl font-bold text-indigo-600">{funnelReport.overallConversionRate}%</span>
        </Card>
        <Card className="p-3">
          <span className="text-slate-400 block">COST PER CONVERSION</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(funnelReport.costPerConversion)}</span>
        </Card>
        <Card className="p-3">
          <span className="text-slate-400 block">REVENUE PER CONVERSION</span>
          <span className="text-xl font-bold text-emerald-600">{formatCurrency(funnelReport.revenuePerConversion)}</span>
        </Card>
      </div>

      <Card title={`Conversion Funnel Breakdown: ${funnelReport.campaignName}`}>
        <div className="space-y-3 p-4 text-xs">
          {funnelReport.stages.map(stage => (
            <div key={stage.stageName} className="space-y-1">
              <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                <span>{stage.stageName}</span>
                <span>{stage.count} members ({stage.conversionPctFromTotal}%)</span>
              </div>
              <ProgressBar value={stage.conversionPctFromTotal} variant="info" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
