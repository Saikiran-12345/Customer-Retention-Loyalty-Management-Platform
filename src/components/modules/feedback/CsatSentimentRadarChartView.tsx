import React from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
} from 'recharts';
import { Smile, Frown, Sparkles } from 'lucide-react';

const SENTIMENT_RADAR_DATA = [
  { driver: 'Shipping Speed', benchmarkTarget: 90, promoterScore: 85, detractorScore: 15 },
  { driver: 'Product Quality', benchmarkTarget: 95, promoterScore: 92, detractorScore: 8 },
  { driver: 'Support Service', benchmarkTarget: 85, promoterScore: 78, detractorScore: 22 },
  { driver: 'Unboxing Packaging', benchmarkTarget: 80, promoterScore: 88, detractorScore: 12 },
  { driver: 'Pricing & Value', benchmarkTarget: 85, promoterScore: 75, detractorScore: 25 },
  { driver: 'Website Usability', benchmarkTarget: 90, promoterScore: 89, detractorScore: 11 },
];

export const CsatSentimentRadarChartView: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recharts CSAT & NPS Sentiment Driver Radar Spider Chart"
        subtitle="Multi-dimensional radar comparison of promoter scores, detractor scores, and target SLA benchmarks across drivers."
      />

      <Card title="CSAT Sentiment Driver Multi-Dimensional Radar (Recharts)">
        <div className="h-96 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={SENTIMENT_RADAR_DATA}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="driver" stroke="#64748b" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '0.375rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Radar name="Promoter Score (%)" dataKey="promoterScore" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
              <Radar name="Target SLA Benchmark" dataKey="benchmarkTarget" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
              <Radar name="Detractor Friction (%)" dataKey="detractorScore" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
