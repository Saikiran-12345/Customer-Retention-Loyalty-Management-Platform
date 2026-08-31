import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Select } from '../../common/Select';
import { Input } from '../../common/Input';
import { customerService } from '../../../services/customerService';
import { calculateTierProgress, getTierRule } from '../../../utils/loyaltyRules';
import { formatCurrency } from '../../../utils/formatters';
import { Calculator, Award } from 'lucide-react';

export interface TierProgressionCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TierProgressionCalculatorModal: React.FC<TierProgressionCalculatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const customers = customerService.getAll();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [simulatedOrderSpend, setSimulatedOrderSpend] = useState(500);

  const customer = customers.find(c => c.id === selectedCustomerId) || customers[0];
  const currentProgress = customer ? calculateTierProgress(customer.totalSpend, customer.loyaltyTier) : null;
  const projectedProgress = customer ? calculateTierProgress(customer.totalSpend + simulatedOrderSpend, customer.loyaltyTier) : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Interactive Loyalty Tier Upgrade Simulator"
      maxWidth="md"
      footer={
        <Button variant="primary" onClick={onClose}>
          Close Simulator
        </Button>
      }
    >
      <div className="space-y-4 text-xs">
        <Select
          label="Target Customer"
          value={selectedCustomerId}
          onChange={e => setSelectedCustomerId(e.target.value)}
          options={customers.map(c => ({
            label: `${c.firstName} ${c.lastName} (Tier: ${c.loyaltyTier})`,
            value: c.id,
          }))}
        />

        <Input
          label="Simulate Additional Purchase Spend ($)"
          type="number"
          value={simulatedOrderSpend}
          onChange={e => setSimulatedOrderSpend(Number(e.target.value))}
        />

        {customer && currentProgress && projectedProgress && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-semibold">CURRENT TIER:</span>
              <span className="font-bold text-slate-900 dark:text-white">{customer.loyaltyTier}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-semibold">NEXT TARGET TIER:</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{currentProgress.nextTierName || 'MAX TIER REACHED'}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t text-sm font-bold">
              <span>PROJECTED SPEND:</span>
              <span className="text-emerald-600">{formatCurrency(customer.totalSpend + simulatedOrderSpend)}</span>
            </div>
            {projectedProgress.spendNeeded === 0 && (
              <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded text-center font-bold">
                🎉 This purchase will trigger an automatic Tier Upgrade!
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
