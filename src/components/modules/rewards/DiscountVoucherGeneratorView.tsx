import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { discountVoucherGeneratorService, DiscountVoucherBatch } from '../../../services/discountVoucherGeneratorService';
import { useNotifications, useModal } from '../../../hooks';
import { Ticket, Plus, Tag } from 'lucide-react';

export const DiscountVoucherGeneratorView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const batches = useMemo(() => discountVoucherGeneratorService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [batchName, setBatchName] = useState('');
  const [codePrefix, setCodePrefix] = useState('PROMO2026');
  const [discountType, setDiscountType] = useState<DiscountVoucherBatch['discountType']>('percentage');
  const [discountValue, setDiscountValue] = useState(15);
  const [totalVouchersGenerated, setTotalVouchersGenerated] = useState(250);

  const handleGenerateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchName.trim()) return;

    discountVoucherGeneratorService.generateBatch({
      batchName: batchName.trim(),
      codePrefix: codePrefix.trim().toUpperCase(),
      discountType,
      discountValue: Number(discountValue),
      totalVouchersGenerated: Number(totalVouchersGenerated),
      minSubtotal: 35,
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    });

    addToast('success', 'Batch Generated', `Generated ${totalVouchersGenerated} vouchers with prefix ${codePrefix}.`);
    addModal.close();
    setBatchName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'batchName',
      header: 'Voucher Promotion Batch',
      sortable: true,
      cell: (row: DiscountVoucherBatch) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.batchName}</span>
          <span className="font-mono text-[10px] text-slate-400">Prefix: {row.codePrefix}-XXXX</span>
        </div>
      ),
    },
    {
      key: 'discountValue',
      header: 'Discount Offer',
      cell: (row: DiscountVoucherBatch) => (
        <Badge variant="primary" size="sm">
          {row.discountType === 'percentage' ? `${row.discountValue}% OFF` : `$${row.discountValue} CASH`}
        </Badge>
      ),
    },
    {
      key: 'totalVouchersGenerated',
      header: 'Vouchers Count',
      align: 'center' as const,
      cell: (row: DiscountVoucherBatch) => <span className="font-bold font-mono text-indigo-600">{row.totalVouchersGenerated}</span>,
    },
    {
      key: 'totalVouchersRedeemed',
      header: 'Redeemed',
      align: 'center' as const,
      cell: (row: DiscountVoucherBatch) => (
        <span className="font-bold font-mono text-emerald-600">
          {row.totalVouchersRedeemed} ({Math.round((row.totalVouchersRedeemed / row.totalVouchersGenerated) * 100)}%)
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bulk Coupon Voucher Code Generator & Batch Manager"
        subtitle="Generate promotional discount voucher batches, track redemption rates, and manage promotional campaigns."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            Generate Voucher Batch
          </Button>
        }
      />

      <Card title="Active Promo Voucher Batches Audit Table">
        <Table columns={columns} data={batches} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Generate Bulk Voucher Batch"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleGenerateBatch}>
              Generate Codes
            </Button>
          </>
        }
      >
        <form onSubmit={handleGenerateBatch} className="space-y-3 text-xs">
          <Input label="Campaign Batch Name" value={batchName} onChange={e => setBatchName(e.target.value)} required />
          <Input label="Coupon Code Prefix (e.g. SUMMER20)" value={codePrefix} onChange={e => setCodePrefix(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Discount Offer Type"
              value={discountType}
              onChange={e => setDiscountType(e.target.value as any)}
              options={[
                { label: 'Percentage Discount (%)', value: 'percentage' },
                { label: 'Fixed Cash Amount ($)', value: 'fixed_amount' },
                { label: 'Free Shipping Voucher', value: 'free_shipping' },
              ]}
            />
            <Input
              label="Discount Value"
              type="number"
              value={discountValue}
              onChange={e => setDiscountValue(Number(e.target.value))}
              required
            />
          </div>
          <Input
            label="Total Vouchers to Generate"
            type="number"
            value={totalVouchersGenerated}
            onChange={e => setTotalVouchersGenerated(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
