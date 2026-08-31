import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { useNotifications } from '../../../hooks';
import { Award, Plus, Sparkles } from 'lucide-react';

export interface LoyaltyRuleBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoyaltyRuleBuilderModal: React.FC<LoyaltyRuleBuilderModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addToast } = useNotifications();

  const [ruleName, setRuleName] = useState('Weekend Double Points Promotion');
  const [multiplier, setMultiplier] = useState(2.0);
  const [condition, setCondition] = useState('orders_over_100');
  const [bonusPoints, setBonusPoints] = useState(250);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Loyalty Rule Activated', `Saved and activated loyalty rule: "${ruleName}"`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Custom Loyalty Points Rule"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} leftIcon={<Sparkles className="w-4 h-4" />}>
            Activate Rule
          </Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-3 text-xs">
        <Input label="Rule Identifier Name" value={ruleName} onChange={e => setRuleName(e.target.value)} required />
        <Select
          label="Trigger Condition"
          value={condition}
          onChange={e => setCondition(e.target.value)}
          options={[
            { label: 'Orders over $100 total', value: 'orders_over_100' },
            { label: 'Customer Birthday Month', value: 'birthday_month' },
            { label: 'First Purchase Bonus', value: 'first_purchase' },
            { label: 'Product Category Bonus (Electronics)', value: 'category_electronics' },
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Points Multiplier (e.g. 2.0x)"
            type="number"
            value={multiplier}
            onChange={e => setMultiplier(Number(e.target.value))}
          />
          <Input
            label="Flat Bonus Points"
            type="number"
            value={bonusPoints}
            onChange={e => setBonusPoints(Number(e.target.value))}
          />
        </div>
      </form>
    </Modal>
  );
};
