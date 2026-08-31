import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Select, Input } from '../../common';
import { loyaltyService } from '../../../services/loyaltyService';
import { customerService } from '../../../services/customerService';
import { LOYALTY_TIER_RULES } from '../../../utils/loyaltyRules';
import { useNotifications, useModal } from '../../../hooks';
import { PointsTransaction } from '../../../types';
import { formatNumber, formatRelativeTime } from '../../../utils/formatters';
import { Award, Plus, ArrowUpRight, ArrowDownRight, RefreshCw, CheckCircle2 } from 'lucide-react';

export const LoyaltyProgramView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const adjustModal = useModal();

  const stats = useMemo(() => loyaltyService.getSummaryStats(), [refreshTrigger]);
  const pointsHistory = useMemo(() => loyaltyService.getPointsHistory(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [pointsDelta, setPointsDelta] = useState(100);
  const [reason, setReason] = useState('Manual bonus points award');

  const handleAdjustPoints = (e: React.FormEvent) => {
    e.preventDefault();
    const result = loyaltyService.addPointsTransaction(
      selectedCustomerId,
      Number(pointsDelta),
      pointsDelta > 0 ? 'manual_adjustment' : 'manual_adjustment',
      reason
    );

    if (result) {
      addToast('success', 'Points Adjusted', `Successfully updated customer points balance.`);
      adjustModal.close();
      setRefreshTrigger(prev => prev + 1);
    }
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: PointsTransaction) => (
        <span className="font-semibold text-slate-900 dark:text-white">{row.customerName}</span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      cell: (row: PointsTransaction) => (
        <Badge variant={row.points > 0 ? 'success' : 'danger'} size="sm">
          {row.type.replace('_', ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      cell: (row: PointsTransaction) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.description}</span>,
    },
    {
      key: 'points',
      header: 'Points',
      align: 'right' as const,
      cell: (row: PointsTransaction) => (
        <span className={`font-bold ${row.points > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {row.points > 0 ? `+${row.points}` : row.points} pts
        </span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Timestamp',
      align: 'right' as const,
      cell: (row: PointsTransaction) => <span className="text-xs text-slate-400">{formatRelativeTime(row.createdAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loyalty Program & Tiers"
        subtitle="Manage loyalty tier qualification thresholds, point earn multipliers, and audit transactions."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={adjustModal.open}>
            Adjust Points Balance
          </Button>
        }
      />

      {/* Tier Rules Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {LOYALTY_TIER_RULES.map(tier => (
          <Card key={tier.name} className="p-4 space-y-2 relative overflow-hidden border-t-4" style={{ borderTopColor: tier.colorHex }}>
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-sm text-slate-900 dark:text-white">{tier.name}</span>
              <Badge variant="primary" size="sm">
                {tier.pointsMultiplier}x
              </Badge>
            </div>
            <p className="text-[11px] text-slate-500">Min Spend: ${tier.minSpend}</p>
            <div className="space-y-1 pt-2 border-t text-[10px] text-slate-600 dark:text-slate-400">
              {tier.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="truncate">{b}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Points History Table */}
      <Card title="Points Transaction Audit History" subtitle="Real-time log of points earned and redeemed across all orders">
        <Table columns={columns} data={pointsHistory} keyExtractor={row => row.id} />
      </Card>

      {/* Adjust Points Modal */}
      <Modal
        isOpen={adjustModal.isOpen}
        onClose={adjustModal.close}
        title="Manual Points Adjustment"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={adjustModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAdjustPoints}>
              Save Adjustment
            </Button>
          </>
        }
      >
        <form onSubmit={handleAdjustPoints} className="space-y-4 text-xs">
          <Select
            label="Target Customer"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName} (Balance: ${c.loyaltyPoints} pts)`,
              value: c.id,
            }))}
          />

          <Input
            label="Points Adjustment (+ for add, - for deduct)"
            type="number"
            value={pointsDelta}
            onChange={e => setPointsDelta(Number(e.target.value))}
            required
          />

          <Input
            label="Reason / Notes"
            value={reason}
            onChange={e => setReason(e.target.value)}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
