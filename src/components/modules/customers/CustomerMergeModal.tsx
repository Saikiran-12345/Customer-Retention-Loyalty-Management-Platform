import React, { useState } from 'react';
import { Customer } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Select } from '../../common/Select';
import { customerService } from '../../../services/customerService';
import { useNotifications } from '../../../hooks';
import { GitMerge, ArrowRight, ShieldAlert } from 'lucide-react';

export interface CustomerMergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMerged?: () => void;
}

export const CustomerMergeModal: React.FC<CustomerMergeModalProps> = ({
  isOpen,
  onClose,
  onMerged,
}) => {
  const { addToast } = useNotifications();
  const customers = customerService.getAll();

  const [primaryId, setPrimaryId] = useState(customers[0]?.id || '');
  const [duplicateId, setDuplicateId] = useState(customers[1]?.id || '');

  const primaryCustomer = customers.find(c => c.id === primaryId);
  const duplicateCustomer = customers.find(c => c.id === duplicateId);

  const handleExecuteMerge = () => {
    if (!primaryCustomer || !duplicateCustomer) return;
    if (primaryId === duplicateId) {
      addToast('error', 'Selection Error', 'Primary and duplicate customer cannot be the same account.');
      return;
    }

    // Merge spend and points into primary account
    const mergedSpend = primaryCustomer.totalSpend + duplicateCustomer.totalSpend;
    const mergedPurchases = primaryCustomer.totalPurchases + duplicateCustomer.totalPurchases;
    const mergedPoints = primaryCustomer.loyaltyPoints + duplicateCustomer.loyaltyPoints;
    const mergedTags = Array.from(new Set([...primaryCustomer.tags, ...duplicateCustomer.tags]));

    customerService.update(primaryCustomer.id, {
      totalSpend: mergedSpend,
      totalPurchases: mergedPurchases,
      loyaltyPoints: mergedPoints,
      tags: mergedTags,
    });

    // Delete duplicate customer record
    customerService.delete(duplicateCustomer.id);

    addToast('success', 'Merge Successful', `Merged ${duplicateCustomer.customerCode} into ${primaryCustomer.customerCode}.`);
    if (onMerged) onMerged();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Merge Duplicate Customer Profiles"
      maxWidth="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleExecuteMerge} leftIcon={<GitMerge className="w-4 h-4" />}>
            Execute Account Merge
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            Merging will consolidate order history, total spend, points balances, and tags into the primary customer record. The duplicate profile will be removed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">Target Primary Record (Keep)</label>
            <Select
              value={primaryId}
              onChange={e => setPrimaryId(e.target.value)}
              options={customers.map(c => ({
                label: `${c.firstName} ${c.lastName} (${c.customerCode})`,
                value: c.id,
              }))}
            />
            {primaryCustomer && (
              <div className="mt-2 p-2 bg-slate-50 dark:bg-slate-800/50 rounded border text-slate-600 dark:text-slate-300">
                <p>Spend: ${primaryCustomer.totalSpend.toFixed(2)}</p>
                <p>Points: {primaryCustomer.loyaltyPoints} pts</p>
              </div>
            )}
          </div>

          <div>
            <label className="font-bold text-rose-600 dark:text-rose-400 block mb-1">Duplicate Record (Merge & Remove)</label>
            <Select
              value={duplicateId}
              onChange={e => setDuplicateId(e.target.value)}
              options={customers.map(c => ({
                label: `${c.firstName} ${c.lastName} (${c.customerCode})`,
                value: c.id,
              }))}
            />
            {duplicateCustomer && (
              <div className="mt-2 p-2 bg-slate-50 dark:bg-slate-800/50 rounded border text-slate-600 dark:text-slate-300">
                <p>Spend: ${duplicateCustomer.totalSpend.toFixed(2)}</p>
                <p>Points: {duplicateCustomer.loyaltyPoints} pts</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
