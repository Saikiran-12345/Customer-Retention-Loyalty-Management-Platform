import React, { useMemo } from 'react';
import { Card } from '../../common/Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { productCatalogService } from '../../../services/productCatalogService';

export const CategorySalesBarChartView: React.FC = () => {
  const products = useMemo(() => productCatalogService.getAll(), []);

  const categoryData = useMemo(() => {
    const map = new Map<string, { category: string; unitsSold: number; revenue: number }>();
    products.forEach(p => {
      const existing = map.get(p.category) || { category: p.category, unitsSold: 0, revenue: 0 };
      map.set(p.category, {
        category: p.category,
        unitsSold: existing.unitsSold + p.totalUnitsSold,
        revenue: existing.revenue + Math.round(p.totalUnitsSold * p.unitPrice),
      });
    });
    return Array.from(map.values());
  }, [products]);

  return (
    <Card title="Product Category Revenue & Sales Volume" subtitle="Breakdown of cumulative units sold and gross revenue per product category">
      <div className="h-64 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
            <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Gross Revenue ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
