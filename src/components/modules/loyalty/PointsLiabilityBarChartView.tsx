import React from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Coins, PiggyBank } from 'lucide-react';

const POINTS_LIABILITY_DATA = [
  { month: 'Jan', issuedPoints: 45000, redeemedPoints: 18000, activeLiability: 27000 },
  { month: 'Feb', issuedPoints: 52000, redeemedPoints: 24000, activeLiability: 28000 },
  { month: 'Mar', issuedPoints: 61000, redeemedPoints: 31000, activeLiability: 30000 },
  { month: 'Apr', issuedPoints: 58000, redeemedPoints: 29000, activeLiability: 29000 },
  { month: 'May', issuedPoints: 64000, redeemedPoints: 36000, activeLiability: 28000 },
  { month: 'Jun', issuedPoints: 72000, redeemedPoints: 42000, activeLiability: 30000 },
];

export const PointsLiabilityBarChartView: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recharts Outstanding Loyalty Points Liability & Redemption Volume"
        subtitle="Track monthly points issued, points redeemed, and active outstanding financial balance liability."
      />

      <Card title="Monthly Points Issuance vs Redemption Liability (Recharts)">
        <div className="h-84 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={POINTS_LIABILITY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '0.375rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar dataKey="issuedPoints" name="Points Issued" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="redeemedPoints" name="Points Redeemed" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="activeLiability" name="Active Net Liability" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
