import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyPointMultiplierEventAccelerationEngineService, MultiplierEngineRecord } from '../../../services/loyaltyPointMultiplierEventAccelerationEngineService';
import { Zap, Coins, Award } from 'lucide-react';

export const LoyaltyPointMultiplierEventAccelerationEngineView: React.FC = () => {
  const records = useMemo(() => loyaltyPointMultiplierEventAccelerationEngineService.getAll(), []);

  const columns = [
    {
      key: 'promoTitle',
      header: 'Multiplier Promo Title',
      sortable: true,
      cell: (row: MultiplierEngineRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.promoTitle}</span>,
    },
    {
      key: 'acceleratorRate',
      header: 'Multiplier Rate',
      align: 'center' as const,
      cell: (row: MultiplierEngineRecord) => <span className="font-bold font-mono text-emerald-600">{row.acceleratorRate}x PTS</span>,
    },
    {
      key: 'memberEnrolledCount',
      header: 'Enrolled Members',
      align: 'center' as const,
      cell: (row: MultiplierEngineRecord) => <span className="font-bold font-mono text-indigo-600">{row.memberEnrolledCount}</span>,
    },
    {
      key: 'bonusPointsIssued',
      header: 'Bonus Points Issued',
      align: 'right' as const,
      cell: (row: MultiplierEngineRecord) => <span className="font-bold font-mono text-emerald-600">+{row.bonusPointsIssued.toLocaleString()} PTS</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Points Multiplier Acceleration Event Engine"
        subtitle="Track special flash promo points acceleration events, bonus points issued, and member participation."
      />

      <Card title="Multiplier Acceleration Engine Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
