import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Button, Badge, Modal, Input, Select, ConfirmDialog } from '../../common';
import { loyaltyService } from '../../../services/loyaltyService';
import { customerService } from '../../../services/customerService';
import { Reward } from '../../../types';
import { useNotifications, useModal } from '../../../hooks';
import { Gift, Plus, ShoppingCart, Edit, Trash2, Tag, Check } from 'lucide-react';

export const RewardsCatalogView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rewards = useMemo(() => loyaltyService.getRewards(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), [refreshTrigger]);

  const addEditModal = useModal<Reward>();
  const redeemModal = useModal<Reward>();
  const deleteConfirm = useModal<Reward>();

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'discount' as Reward['category'],
    pointsRequired: 500,
    discountValue: 25,
    discountType: 'fixed' as 'fixed' | 'percentage',
    stockQuantity: -1,
    expiryDays: 30,
    status: 'active' as Reward['status'],
  });

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      category: 'discount',
      pointsRequired: 500,
      discountValue: 25,
      discountType: 'fixed',
      stockQuantity: -1,
      expiryDays: 30,
      status: 'active',
    });
    addEditModal.open();
  };

  const handleOpenEdit = (reward: Reward) => {
    setFormData({
      title: reward.title,
      description: reward.description,
      category: reward.category,
      pointsRequired: reward.pointsRequired,
      discountValue: reward.discountValue,
      discountType: reward.discountType,
      stockQuantity: reward.stockQuantity,
      expiryDays: reward.expiryDays,
      status: reward.status,
    });
    addEditModal.open(reward);
  };

  const handleSaveReward = (e: React.FormEvent) => {
    e.preventDefault();
    if (addEditModal.data) {
      loyaltyService.updateReward(addEditModal.data.id, formData);
      addToast('success', 'Reward Updated', `Updated reward item "${formData.title}"`);
    } else {
      loyaltyService.createReward(formData);
      addToast('success', 'Reward Created', `Created new reward item "${formData.title}"`);
    }
    addEditModal.close();
    setRefreshTrigger(prev => prev + 1);
  };

  const handleDeleteReward = () => {
    if (deleteConfirm.data) {
      loyaltyService.deleteReward(deleteConfirm.data.id);
      addToast('info', 'Reward Removed', `Removed reward "${deleteConfirm.data.title}"`);
      deleteConfirm.close();
      setRefreshTrigger(prev => prev + 1);
    }
  };

  const handleExecuteRedemption = () => {
    if (!redeemModal.data) return;
    const res = loyaltyService.redeemReward(selectedCustomerId, redeemModal.data.id);

    if (res.success && res.redemption) {
      addToast('success', 'Reward Redeemed!', `Coupon ${res.redemption.couponCode} generated for customer.`);
      redeemModal.close();
      setRefreshTrigger(prev => prev + 1);
    } else {
      addToast('error', 'Redemption Failed', res.error || 'Failed to redeem reward');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rewards Catalog"
        subtitle="Manage reward items, point costs, coupon vouchers, and process redemptions."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={handleOpenCreate}>
            Add New Reward
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rewards.map(reward => (
          <Card key={reward.id} className="p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-start justify-between">
                <Badge variant="primary" size="sm">
                  {reward.category.replace('_', ' ').toUpperCase()}
                </Badge>
                <div className="flex gap-1">
                  <button onClick={() => handleOpenEdit(reward)} className="p-1 text-slate-400 hover:text-indigo-600">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteConfirm.open(reward)} className="p-1 text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white text-base mt-2">{reward.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{reward.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">COST IN POINTS:</span>
                <span className="font-bold text-base text-indigo-600 dark:text-indigo-400">{reward.pointsRequired} pts</span>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Redeemed: {reward.timesRedeemed} times</span>
                <span>Stock: {reward.stockQuantity === -1 ? 'Unlimited' : reward.stockQuantity}</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                leftIcon={<Gift className="w-4 h-4" />}
                onClick={() => redeemModal.open(reward)}
              >
                Redeem for Customer
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Reward Modal */}
      <Modal
        isOpen={addEditModal.isOpen}
        onClose={addEditModal.close}
        title={addEditModal.data ? 'Edit Reward Item' : 'Create New Reward Item'}
        maxWidth="lg"
        footer={
          <>
            <Button variant="outline" onClick={addEditModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveReward}>
              Save Reward
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveReward} className="space-y-3 text-xs">
          <Input
            label="Reward Title"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <Input
            label="Description"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Category"
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value as any })}
              options={[
                { label: 'Discount Voucher', value: 'discount' },
                { label: 'Free Product', value: 'free_product' },
                { label: 'Free Shipping', value: 'shipping' },
                { label: 'VIP Pass', value: 'vip_access' },
              ]}
            />
            <Input
              label="Points Required"
              type="number"
              value={formData.pointsRequired}
              onChange={e => setFormData({ ...formData, pointsRequired: Number(e.target.value) })}
            />
          </div>
        </form>
      </Modal>

      {/* Redeem Modal */}
      {redeemModal.data && (
        <Modal
          isOpen={redeemModal.isOpen}
          onClose={redeemModal.close}
          title={`Redeem: ${redeemModal.data.title}`}
          maxWidth="md"
          footer={
            <>
              <Button variant="outline" onClick={redeemModal.close}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleExecuteRedemption}>
                Confirm Redemption
              </Button>
            </>
          }
        >
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300">
              Select the target customer to redeem this reward for <strong>{redeemModal.data.pointsRequired} points</strong>.
            </p>
            <Select
              label="Select Customer"
              value={selectedCustomerId}
              onChange={e => setSelectedCustomerId(e.target.value)}
              options={customers.map(c => ({
                label: `${c.firstName} ${c.lastName} (Points: ${c.loyaltyPoints})`,
                value: c.id,
              }))}
            />
          </div>
        </Modal>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={deleteConfirm.close}
        onConfirm={handleDeleteReward}
        title="Delete Reward"
        message={`Are you sure you want to remove reward "${deleteConfirm.data?.title}"?`}
      />
    </div>
  );
};
