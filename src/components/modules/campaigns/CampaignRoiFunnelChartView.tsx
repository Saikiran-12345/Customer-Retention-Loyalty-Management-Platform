import React from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Target, TrendingUp, BarChart } from 'lucide-react';

const CAMPAIGN_SCATTER_DATA = [
  { campaign: 'Spring VIP Email', budget: 1500, roas: 5.2, revenue: 7800 },
  { campaign: 'Win-Back Promo', budget: 800, roas: 3.4, revenue: 2720 },
  { campaign: 'Double Points Weekend', budget: 1200, roas: 4.8, revenue: 5760 },
  { campaign: 'Social Media Retargeting', budget: 2500, roas: 2.1, revenue: 5250 },
  { campaign: 'Referral Booster Campaign', budget: 600, roas: 6.5, revenue: 3900 },
];

export const CampaignRoiFunnelChartView: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recharts Campaign ROAS vs Budget Scatter Matrix"
        subtitle="Scatter matrix correlating campaign ad spend budget with ROAS multiples and gross revenue generated."
      />

      <Card title="Campaign ROAS vs Ad Budget Spend Matrix (Recharts Scatter Chart)">
        <div className="h-84 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="budget" name="Ad Budget ($)" stroke="#64748b" fontSize={12} unit="$" />
              <YAxis dataKey="roas" name="ROAS Multiple" stroke="#64748b" fontSize={12} unit="x" domain={[0, 8]} />
              <ZAxis dataKey="revenue" range={[100, 500]} name="Gross Revenue ($)" />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '0.375rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Scatter name="Active Marketing Campaigns" data={CAMPAIGN_SCATTER_DATA} fill="#6366f1" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
