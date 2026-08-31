import React from 'react';
import { Card } from '../../common/Card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { TimeSeriesDataPoint } from '../../../types';

export interface CustomerGrowthChartCardProps {
  data: TimeSeriesDataPoint[];
}

export const CustomerGrowthChartCard: React.FC<CustomerGrowthChartCardProps> = ({ data }) => {
  return (
    <Card title="Customer Acquisition vs Retention Growth" subtitle="Daily count of newly registered members vs retained returning buyers">
      <div className="h-72 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorRet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
            <Area type="monotone" dataKey="newCustomers" stroke="#0284c7" fill="url(#colorNew)" name="New Members" />
            <Area type="monotone" dataKey="retainedCustomers" stroke="#10b981" fill="url(#colorRet)" name="Retained Buyers" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
