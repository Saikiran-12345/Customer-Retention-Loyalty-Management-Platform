import React, { useMemo, useState } from 'react';
import { PageHeader, Card, StatCard, Select } from '../../common';
import { analyticsService } from '../../../services/analyticsService';
import { formatCurrency, formatNumber } from '../../../utils/formatters';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

export const AnalyticsView: React.FC = () => {
  const [daysRange, setDaysRange] = useState(30);

  const timeSeriesData = useMemo(() => analyticsService.getTimeSeriesData(daysRange), [daysRange]);
  const categoryRevenue = useMemo(() => analyticsService.getCategoryRevenueDistribution(), []);
  const segmentData = useMemo(() => analyticsService.getSegmentDistribution(), []);
  const tierData = useMemo(() => analyticsService.getTierDistribution(), []);

  const COLORS = ['#4f46e5', '#0284c7', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CRM & Loyalty Analytics Suite"
        subtitle="In-depth analytics on revenue velocity, points issuance vs redemption, and segment profitability."
        actions={
          <Select
            value={daysRange}
            onChange={e => setDaysRange(Number(e.target.value))}
            options={[
              { label: 'Past 14 Days', value: 14 },
              { label: 'Past 30 Days', value: 30 },
              { label: 'Past 90 Days', value: 90 },
            ]}
          />
        }
      />

      {/* Revenue & Points Comparison Line Chart */}
      <Card title="Revenue & Points Earned Time Series" subtitle="Daily correlation between order revenue and loyalty points issued">
        <div className="h-80 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeSeriesData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
              <Line type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} name="Gross Revenue ($)" />
              <Line type="monotone" dataKey="pointsEarned" stroke="#10b981" strokeWidth={2} name="Points Earned" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Revenue Distribution Bar Chart */}
        <Card title="Revenue Share by Product Category">
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryRevenue} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="revenue" fill="#0284c7" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Loyalty Tier Points Balance Pie Chart */}
        <Card title="Loyalty Points Balance by Tier">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierData}
                  dataKey="totalPointsBalance"
                  nameKey="tierName"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {tierData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
