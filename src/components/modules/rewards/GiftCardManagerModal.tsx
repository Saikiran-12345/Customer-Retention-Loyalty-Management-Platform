import React, { useState } from 'react';
import { Customer } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { giftCardService } from '../../../services/giftCardService';
import { customerService } from '../../../services/customerService';
import { useNotifications } from '../../../hooks';
import { CreditCard, Plus, Check } from 'lucide-react';

export interface GiftCardManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIssued?: () => void;
}

export const GiftCardManagerModal: React.FC<GiftCardManagerModalProps> = ({
  isOpen,
  onClose,
  onIssued,
}) => {
  const { addToast } = useNotifications();
  const customers = customerService.getAll();

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [initialBalance, setInitialBalance] = useState(50);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);

    const card = giftCardService.issueGiftCard(
      Number(initialBalance),
      customer?.id,
      customer ? `${customer.firstName} ${customer.lastName}` : undefined
    );

    addToast('success', 'Gift Card Issued', `Issued $${initialBalance} gift card code ${card.code}.`);
    if (onIssued) onIssued();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Issue Digital Gift Card / Store Credit Voucher"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} leftIcon={<CreditCard className="w-4 h-4" />}>
            Issue Gift Card
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <Select
          label="Target Recipient Customer"
          value={selectedCustomerId}
          onChange={e => setSelectedCustomerId(e.target.value)}
          options={customers.map(c => ({
            label: `${c.firstName} ${c.lastName} (${c.email})`,
            value: c.id,
          }))}
        />
        <Input
          label="Gift Card Initial Store Credit Value ($)"
          type="number"
          value={initialBalance}
          onChange={e => setInitialBalance(Number(e.target.value))}
          required
        />
      </form>
    </Modal>
  );
};
