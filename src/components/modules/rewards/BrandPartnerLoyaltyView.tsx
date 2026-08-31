import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { brandPartnerLoyaltyService, BrandPartnerReward } from '../../../services/brandPartnerLoyaltyService';
import { useNotifications, useModal } from '../../../hooks';
import { Store, Plus, ExternalLink, Gift } from 'lucide-react';

export const BrandPartnerLoyaltyView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const partners = useMemo(() => brandPartnerLoyaltyService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [brandName, setBrandName] = useState('');
  const [perkDescription, setPerkDescription] = useState('');
  const [category, setCategory] = useState<BrandPartnerReward['category']>('dining');
  const [pointsRequired, setPointsRequired] = useState(1000);
  const [partnerWebsite, setPartnerWebsite] = useState('');

  const handleCreatePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    brandPartnerLoyaltyService.addPartner({
      brandName: brandName.trim(),
      perkDescription: perkDescription.trim(),
      category,
      pointsRequired: Number(pointsRequired),
      voucherCodeFormat: `${brandName.substring(0, 3).toUpperCase()}-XXXX-YYYY`,
      partnerWebsite: partnerWebsite.trim() || 'https://partner.com',
      isActive: true,
    });

    addToast('success', 'Partner Added', `Saved brand partner reward "${brandName}".`);
    addModal.close();
    setBrandName('');
    setPerkDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'brandName',
      header: 'Brand Partner',
      sortable: true,
      cell: (row: BrandPartnerReward) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.brandName}</span>
          <span className="text-[11px] text-slate-400">{row.perkDescription}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: BrandPartnerReward) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'pointsRequired',
      header: 'Points Cost',
      align: 'center' as const,
      cell: (row: BrandPartnerReward) => <span className="font-bold font-mono text-indigo-600">{row.pointsRequired} pts</span>,
    },
    {
      key: 'totalVouchersIssued',
      header: 'Vouchers Issued',
      align: 'center' as const,
      cell: (row: BrandPartnerReward) => <span className="font-bold font-mono text-emerald-600">{row.totalVouchersIssued}</span>,
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: BrandPartnerReward) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Brand Partner Affiliate Rewards Marketplace"
        subtitle="Manage cross-brand partner rewards e.g. Starbucks e-vouchers, Delta SkyMiles, Uber Eats credits."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Brand Partner
          </Button>
        }
      />

      <Card title="Active Brand Partner Rewards Table">
        <Table columns={columns} data={partners} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Brand Partner Reward"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreatePartner}>
              Save Partner Reward
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreatePartner} className="space-y-3 text-xs">
          <Input label="Brand Name Identifier" value={brandName} onChange={e => setBrandName(e.target.value)} required />
          <Input label="Perk Voucher Description" value={perkDescription} onChange={e => setPerkDescription(e.target.value)} required />
          <Select
            label="Category"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'Dining & Coffee', value: 'dining' },
              { label: 'Travel & Airlines', value: 'travel' },
              { label: 'Entertainment & Movies', value: 'entertainment' },
              { label: 'Fashion & Retail', value: 'fashion' },
              { label: 'Tech & Electronics', value: 'tech' },
            ]}
          />
          <Input
            label="Points Required to Redeem"
            type="number"
            value={pointsRequired}
            onChange={e => setPointsRequired(Number(e.target.value))}
            required
          />
          <Input label="Partner Website URL" value={partnerWebsite} onChange={e => setPartnerWebsite(e.target.value)} />
        </form>
      </Modal>
    </div>
  );
};
