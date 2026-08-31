import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { loyaltyService } from '../../../services/loyaltyService';
import { RewardCategory } from '../../../types';
import { useNotifications } from '../../../hooks';
import { Gift, Plus } from 'lucide-react';

export interface RewardCatalogManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export const RewardCatalogManagerModal: React.FC<RewardCatalogManagerModalProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const { addToast } = useNotifications();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pointsRequired, setPointsRequired] = useState(500);
  const [category, setCategory] = useState<RewardCategory>('discount');
  const [discountValue, setDiscountValue] = useState(25);
  const [stockQuantity, setStockQuantity] = useState(50);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    loyaltyService.createReward({
      title: title.trim(),
      description: description.trim(),
      pointsRequired: Number(pointsRequired),
      category,
      discountValue: Number(discountValue),
      discountType: 'fixed',
      stockQuantity: Number(stockQuantity),
      status: 'active',
      expiryDays: 30,
      imageUrl: '',
    });

    addToast('success', 'Reward Created', `Created reward item "${title}".`);
    if (onSaved) onSaved();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Loyalty Reward Item"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} leftIcon={<Plus className="w-4 h-4" />}>
            Add to Catalog
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <Input label="Reward Item Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Points Required"
            type="number"
            value={pointsRequired}
            onChange={e => setPointsRequired(Number(e.target.value))}
            required
          />
          <Select
            label="Category"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'Store Discount Voucher', value: 'discount' },
              { label: 'Free Product Item', value: 'free_product' },
              { label: 'Free Shipping Voucher', value: 'shipping' },
              { label: 'Partner Gift Card', value: 'gift_card' },
              { label: 'VIP Exclusive Access', value: 'vip_access' },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Monetary Discount Value ($)"
            type="number"
            value={discountValue}
            onChange={e => setDiscountValue(Number(e.target.value))}
            required
          />
          <Input
            label="Initial Stock Inventory (-1 for unlimited)"
            type="number"
            value={stockQuantity}
            onChange={e => setStockQuantity(Number(e.target.value))}
            required
          />
        </div>
      </form>
    </Modal>
  );
};
