import React from 'react';
import { Campaign } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { ProgressBar } from '../../common/ProgressBar';
import { formatCurrency } from '../../../utils/formatters';
import { Megaphone, TrendingUp, Users, DollarSign } from 'lucide-react';

export interface CampaignPerformanceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: Campaign | null;
}

export const CampaignPerformanceDetailModal: React.FC<CampaignPerformanceDetailModalProps> = ({
  isOpen,
  onClose,
  campaign,
}) => {
  if (!campaign) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Campaign ROI Audit: ${campaign.name}`}
      maxWidth="lg"
      footer={
        <Button variant="primary" onClick={onClose}>
          Close Performance View
        </Button>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border">
            <span className="text-slate-400 block text-[10px]">BUDGET</span>
            <span className="font-bold text-slate-900 dark:text-white text-sm">{formatCurrency(campaign.budget)}</span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border">
            <span className="text-slate-400 block text-[10px]">REVENUE</span>
            <span className="font-bold text-emerald-600 text-sm">{formatCurrency(campaign.totalRevenueGenerated)}</span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border">
            <span className="text-slate-400 block text-[10px]">CONVERSION RATE</span>
            <span className="font-bold text-indigo-600 text-sm">{campaign.conversionRate}%</span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border">
            <span className="text-slate-400 block text-[10px]">ROI</span>
            <span className="font-bold text-indigo-600 text-sm">+{campaign.roi}%</span>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Audience Funnel Breakdown</h4>
          <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border">
            <div>
              <ProgressBar label="Targeted Audience" value={100} sublabel={`${campaign.targetAudienceCount} members`} />
            </div>
            <div>
              <ProgressBar
                label="Reached Audience"
                value={(campaign.reachedAudienceCount / campaign.targetAudienceCount) * 100}
                sublabel={`${campaign.reachedAudienceCount} members`}
                variant="info"
              />
            </div>
            <div>
              <ProgressBar
                label="Converted Buyers"
                value={(campaign.conversionCount / campaign.targetAudienceCount) * 100}
                sublabel={`${campaign.conversionCount} members`}
                variant="success"
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
