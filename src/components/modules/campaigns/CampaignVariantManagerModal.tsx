import React, { useState } from 'react';
import { Campaign } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Badge } from '../../common/Badge';
import { useNotifications } from '../../../hooks';
import { Megaphone, Plus, Split, Check } from 'lucide-react';

export interface CampaignVariantManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: Campaign | null;
}

export const CampaignVariantManagerModal: React.FC<CampaignVariantManagerModalProps> = ({
  isOpen,
  onClose,
  campaign,
}) => {
  const { addToast } = useNotifications();
  const [variants, setVariants] = useState([
    { id: 'v-a', name: 'Variant A (15% Off Discount)', trafficWeight: 50, conversionRate: 14.2 },
    { id: 'v-b', name: 'Variant B (250 Bonus Points)', trafficWeight: 50, conversionRate: 18.5 },
  ]);
  const [newVariantName, setNewVariantName] = useState('');

  if (!campaign) return null;

  const handleAddVariant = () => {
    if (newVariantName.trim()) {
      setVariants([...variants, { id: `v-${Date.now()}`, name: newVariantName.trim(), trafficWeight: 33, conversionRate: 0 }]);
      setNewVariantName('');
      addToast('success', 'A/B Variant Added', `Created new testing variant "${newVariantName}".`);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`A/B Split Test Variant Manager: ${campaign.name}`}
      maxWidth="md"
      footer={
        <Button variant="primary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="space-y-2">
          {variants.map(v => (
            <div key={v.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border flex justify-between items-center">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">{v.name}</span>
                <span className="text-[10px] text-slate-400">Traffic Allocation: {v.trafficWeight}%</span>
              </div>
              <Badge variant="success" size="sm">
                {v.conversionRate}% Conversion
              </Badge>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="New variant name (e.g. Variant C)..."
            value={newVariantName}
            onChange={e => setNewVariantName(e.target.value)}
          />
          <Button variant="secondary" size="sm" onClick={handleAddVariant} leftIcon={<Plus className="w-3.5 h-3.5" />}>
            Add Variant
          </Button>
        </div>
      </div>
    </Modal>
  );
};
