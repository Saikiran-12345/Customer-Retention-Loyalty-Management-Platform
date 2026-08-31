import React, { useMemo } from 'react';
import { PageHeader, Card } from '../../common';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { analyticsService } from '../../../services/analyticsService';

export const CustomerGrowthAnalyticsView: React.FC = () => {
  const trendData = useMemo(() => analyticsService.getTimeSeriesData(30), []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Acquisition & Retention Growth Analytics"
        subtitle="Daily acquisition trend of newly registered customer profiles versus returning buyer retention rates."
      />
      <Card title="Acquisition vs Retention Growth Chart">
        <div className="h-80 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorNewGrow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorRetGrow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="newCustomers" stroke="#0284c7" fill="url(#colorNewGrow)" name="New Registered Members" />
              <Area type="monotone" dataKey="retainedCustomers" stroke="#10b981" fill="url(#colorRetGrow)" name="Retained Repeat Buyers" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
