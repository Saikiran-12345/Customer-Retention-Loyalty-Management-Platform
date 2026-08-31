import React from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { DollarSign, TrendingUp, BarChart2 } from 'lucide-react';

const PAYBACK_WATERFALL_DATA = [
  { month: 'Month 1', cacCost: 120, grossRevenue: 45, cumulativeMargin: 25, paybackNet: -95 },
  { month: 'Month 2', cacCost: 0, grossRevenue: 85, cumulativeMargin: 65, paybackNet: -55 },
  { month: 'Month 3', cacCost: 0, grossRevenue: 135, cumulativeMargin: 105, paybackNet: -15 },
  { month: 'Month 4', cacCost: 0, grossRevenue: 190, cumulativeMargin: 145, paybackNet: 25 },
  { month: 'Month 5', cacCost: 0, grossRevenue: 250, cumulativeMargin: 190, paybackNet: 70 },
  { month: 'Month 6', cacCost: 0, grossRevenue: 310, cumulativeMargin: 240, paybackNet: 120 },
];

export const LtvPaybackWaterfallChartView: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recharts CAC Acquisition Payback & Cumulative LTV Trajectory"
        subtitle="Track Customer Acquisition Cost (CAC) payback inflection month and net profit margin trajectory over time."
      />

      <Card title="CAC Payback & LTV Trajectory Waterfall (Recharts Composed Chart)">
        <div className="h-84 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={PAYBACK_WATERFALL_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} unit="$" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '0.375rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar dataKey="grossRevenue" name="Gross Cumulative Spend ($)" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="cumulativeMargin" name="Cumulative Margin ($)" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="paybackNet" name="Net Payback Line ($)" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
