import React, { useState } from 'react';
import { PageHeader, Card, Button, Input, Select, Badge } from '../../common';
import { retentionService } from '../../../services/retentionService';
import { campaignService } from '../../../services/campaignService';
import { useNotifications } from '../../../hooks';
import { Megaphone, Send, Sparkles, AlertTriangle } from 'lucide-react';

export const WinBackCampaignBuilderView: React.FC = () => {
  const { addToast } = useNotifications();

  const [campaignName, setCampaignName] = useState('Win-Back 15% Inactive Outreach');
  const [targetSegment, setTargetSegment] = useState('at_risk');
  const [discountPercent, setDiscountPercent] = useState(15);
  const [bonusPoints, setBonusPoints] = useState(250);
  const [emailSubject, setEmailSubject] = useState('We Miss You! Here is 15% off your next purchase + 250 Bonus Points');

  const atRiskProfiles = retentionService.getProfilesByRisk('high').concat(retentionService.getProfilesByRisk('critical'));

  const handleLaunchCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    campaignService.create({
      name: campaignName,
      code: `WINBACK-${Date.now().toString().slice(-4)}`,
      description: `Targeted automated winback outreach for ${atRiskProfiles.length} at-risk inactive customers.`,
      type: 'win_back',
      status: 'active',
      targetSegment,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2024-12-31',
      budget: 1500,
      discountPercentageOffer: discountPercent,
      bonusPointsOffer: bonusPoints,
      targetAudienceCount: atRiskProfiles.length,
      createdBy: 'Sarah Jenkins',
    });

    addToast('success', 'Win-Back Campaign Launched', `Campaign "${campaignName}" deployed to ${atRiskProfiles.length} at-risk members.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Automated Win-Back Campaign Builder"
        subtitle="Configure win-back offers and targeted incentives for inactive customers."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Win-Back Campaign Setup" className="lg:col-span-2">
          <form onSubmit={handleLaunchCampaign} className="space-y-4 text-xs">
            <Input label="Campaign Name" value={campaignName} onChange={e => setCampaignName(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Target Churn Risk Cohort"
                value={targetSegment}
                onChange={e => setTargetSegment(e.target.value)}
                options={[
                  { label: `High & Critical Risk (${atRiskProfiles.length} members)`, value: 'at_risk' },
                  { label: 'Inactive 90+ Days', value: 'inactive' },
                ]}
              />
              <Input
                label="Incentive Discount (%)"
                type="number"
                value={discountPercent}
                onChange={e => setDiscountPercent(Number(e.target.value))}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Bonus Points Grant"
                type="number"
                value={bonusPoints}
                onChange={e => setBonusPoints(Number(e.target.value))}
              />
              <Input
                label="Email Offer Subject Line"
                value={emailSubject}
                onChange={e => setEmailSubject(e.target.value)}
                required
              />
            </div>

            <Button type="submit" variant="primary" leftIcon={<Send className="w-4 h-4" />}>
              Launch Automated Win-Back Campaign
            </Button>
          </form>
        </Card>

        <Card title="Target Audience Audience Forecast" className="lg:col-span-1">
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 text-amber-900 dark:text-amber-200">
              <span className="font-bold block text-sm">{atRiskProfiles.length} At-Risk Members</span>
              <p className="mt-1">Qualified candidates matching inactivity rule criteria.</p>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-slate-700 dark:text-slate-300 block uppercase">Sample Recipients:</span>
              {atRiskProfiles.slice(0, 4).map(p => (
                <div key={p.customerId} className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800/40 rounded border">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{p.customerName}</span>
                    <span className="text-[10px] text-slate-400">{p.daysSinceLastPurchase} days inactive</span>
                  </div>
                  <Badge variant="danger" size="sm">
                    {p.churnRiskScore}/100 Risk
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
