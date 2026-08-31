import React, { useState } from 'react';
import { Card } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { LOYALTY_TIER_RULES } from '../../../utils/loyaltyRules';
import { LoyaltyTierName } from '../../../types';
import { Check, Plus, Edit2 } from 'lucide-react';

export const TierBenefitsManager: React.FC = () => {
  const [tierRules, setTierRules] = useState(LOYALTY_TIER_RULES);
  const [selectedTier, setSelectedTier] = useState<LoyaltyTierName>('Gold');
  const [newBenefitInput, setNewBenefitInput] = useState('');

  const currentRule = tierRules.find(r => r.name === selectedTier) || tierRules[0];

  const handleAddBenefit = () => {
    if (newBenefitInput.trim()) {
      const updated = tierRules.map(r => {
        if (r.name === selectedTier) {
          return { ...r, benefits: [...r.benefits, newBenefitInput.trim()] };
        }
        return r;
      });
      setTierRules(updated);
      setNewBenefitInput('');
    }
  };

  return (
    <Card title="Loyalty Tier Perk & Benefits Matrix Editor" subtitle="Configure tier discounts, point multipliers, and VIP perks">
      <div className="space-y-4 text-xs">
        <div className="flex gap-2 border-b pb-3 overflow-x-auto">
          {tierRules.map(t => (
            <button
              key={t.name}
              onClick={() => setSelectedTier(t.name)}
              className={`px-3 py-1.5 rounded-lg font-bold border transition-colors ${
                selectedTier === t.name
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.name} ({t.pointsMultiplier}x)
            </button>
          ))}
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{currentRule.name} Tier Configuration</h4>
            <Badge variant="primary">{currentRule.discountPercentage}% Discount</Badge>
          </div>

          <div className="space-y-1.5">
            <span className="font-semibold text-slate-600 dark:text-slate-400 block">Active Perk List:</span>
            {currentRule.benefits.map((b, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded border">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-slate-800 dark:text-slate-200 font-medium">{b}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <Input
              placeholder="Add new perk (e.g. Free express shipping)..."
              value={newBenefitInput}
              onChange={e => setNewBenefitInput(e.target.value)}
            />
            <Button variant="primary" size="sm" onClick={handleAddBenefit} leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Perk
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
