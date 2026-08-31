import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignABTestingService } from '../../../services/campaignABTestingService';
import { formatCurrency } from '../../../utils/formatters';
import { Split, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

export const CampaignABTestingView: React.FC = () => {
  const experiments = useMemo(() => campaignABTestingService.getAll(), []);
  const activeExp = experiments[0];
  const analysis = useMemo(() => {
    return activeExp ? campaignABTestingService.analyzeExperiment(activeExp.id) : null;
  }, [activeExp]);

  if (!activeExp || !analysis) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaign A/B Split Test Statistical Analysis"
        subtitle="Evaluate conversion lift, statistical significance, and winning A/B campaign variants."
      />

      <Card title={`Split Test Audit: ${activeExp.campaignName}`}>
        <div className="space-y-4 text-xs">
          <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 rounded-xl space-y-1">
            <span className="font-bold text-indigo-900 dark:text-indigo-200 block text-sm">Automated Decision Engine Recommendation:</span>
            <p className="text-slate-700 dark:text-slate-300">{analysis.recommendation}</p>
            <div className="pt-2 flex gap-2">
              <Badge variant="success">Confidence: {analysis.confidenceLevelPct}%</Badge>
              <Badge variant="primary">Conversion Lift: +{analysis.conversionLiftPct}%</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeExp.variants.map(v => {
              const rate = Math.round((v.conversionsCount / (v.impressionsCount || 1)) * 100 * 10) / 10;
              const isWinner = v.variantId === analysis.winningVariantId;

              return (
                <div
                  key={v.variantId}
                  className={`p-4 rounded-xl border space-y-2 ${
                    isWinner
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white">
                    <span>{v.variantName}</span>
                    {isWinner && (
                      <Badge variant="success" size="sm">
                        WINNER
                      </Badge>
                    )}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 space-y-1">
                    <p>Impressions: {v.impressionsCount}</p>
                    <p>Conversions: {v.conversionsCount} ({rate}%)</p>
                    <p className="font-bold text-indigo-600">Revenue: {formatCurrency(v.revenueGenerated)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
};
