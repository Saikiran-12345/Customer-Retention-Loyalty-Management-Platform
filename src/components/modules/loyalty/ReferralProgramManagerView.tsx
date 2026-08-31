import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { referralProgramService, ReferralRecord } from '../../../services/referralProgramService';
import { customerService } from '../../../services/customerService';
import { useNotifications, useModal } from '../../../hooks';
import { formatDate } from '../../../utils/formatters';
import { Users, Plus, CheckCircle, Gift } from 'lucide-react';

export const ReferralProgramManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const referrals = useMemo(() => referralProgramService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);

  const addModal = useModal();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [referredEmail, setReferredEmail] = useState('');

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);
    if (!customer || !referredEmail.trim()) return;

    referralProgramService.createReferral(
      customer.id,
      `${customer.firstName} ${customer.lastName}`,
      referredEmail.trim()
    );

    addToast('success', 'Referral Created', `Generated referral link for ${referredEmail}`);
    addModal.close();
    setReferredEmail('');
    setRefreshTrigger(prev => prev + 1);
  };

  const handleRewardReferral = (id: string) => {
    referralProgramService.completeReferral(id);
    addToast('success', 'Referral Rewarded', 'Awarded 500 bonus loyalty points to referrer.');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'referrerName',
      header: 'Referrer Member',
      sortable: true,
      cell: (row: ReferralRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.referrerName}</span>,
    },
    {
      key: 'referredCustomerEmail',
      header: 'Referred Email',
      cell: (row: ReferralRecord) => <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">{row.referredCustomerEmail}</span>,
    },
    {
      key: 'referralCode',
      header: 'Referral Code',
      cell: (row: ReferralRecord) => <Badge variant="primary" size="sm">{row.referralCode}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row: ReferralRecord) => (
        <Badge variant={row.status === 'rewarded' ? 'success' : 'warning'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: ReferralRecord) =>
        row.status === 'pending' ? (
          <Button variant="outline" size="sm" onClick={() => handleRewardReferral(row.id)}>
            Complete & Award +500 pts
          </Button>
        ) : (
          <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Referral Program"
        subtitle="Track customer invite links and award referral bonus points when invited friends place orders."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Referral Link
          </Button>
        }
      />

      <Card title="Referral Program Audit History">
        <Table columns={columns} data={referrals} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Customer Referral Invite"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateReferral}>
              Generate Link
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateReferral} className="space-y-3 text-xs">
          <Select
            label="Referrer Customer"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName}`,
              value: c.id,
            }))}
          />
          <Input
            label="Referred Friend's Email Address"
            type="email"
            value={referredEmail}
            onChange={e => setReferredEmail(e.target.value)}
            required
            placeholder="friend@example.com"
          />
        </form>
      </Modal>
    </div>
  );
};
