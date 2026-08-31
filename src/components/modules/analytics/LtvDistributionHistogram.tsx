import React from 'react';
import { Card } from '../../common/Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export interface LtvDistributionHistogramProps {
  customers: Array<{ totalSpend: number }>;
}

export const LtvDistributionHistogram: React.FC<LtvDistributionHistogramProps> = ({ customers }) => {
  const buckets = [
    { range: '$0 - $250', count: 0 },
    { range: '$251 - $500', count: 0 },
    { range: '$501 - $1000', count: 0 },
    { range: '$1001 - $2500', count: 0 },
    { range: '$2500+', count: 0 },
  ];

  customers.forEach(c => {
    if (c.totalSpend <= 250) buckets[0].count++;
    else if (c.totalSpend <= 500) buckets[1].count++;
    else if (c.totalSpend <= 1000) buckets[2].count++;
    else if (c.totalSpend <= 2500) buckets[3].count++;
    else buckets[4].count++;
  });

  return (
    <Card title="Customer LTV Spend Bucket Distribution" subtitle="Distribution of customer count across cumulative lifetime spend brackets">
      <div className="h-64 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={buckets} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
            <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} name="Customers" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
