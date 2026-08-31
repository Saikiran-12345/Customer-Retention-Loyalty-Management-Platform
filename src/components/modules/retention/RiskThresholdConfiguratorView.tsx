import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Button, Input } from '../../common';
import { riskThresholdConfiguratorService } from '../../../services/riskThresholdConfiguratorService';
import { useNotifications } from '../../../hooks';
import { ShieldAlert, Sliders, Save, CheckCircle2 } from 'lucide-react';

export const RiskThresholdConfiguratorView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const config = useMemo(() => riskThresholdConfiguratorService.getConfig(), [refreshTrigger]);

  const [inactivityWeightPct, setInactivityWeightPct] = useState(config.inactivityWeightPct);
  const [npsScoreWeightPct, setNpsScoreWeightPct] = useState(config.npsScoreWeightPct);
  const [supportTicketWeightPct, setSupportTicketWeightPct] = useState(config.supportTicketWeightPct);
  const [highRiskCutoffScore, setHighRiskCutoffScore] = useState(config.highRiskCutoffScore);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    riskThresholdConfiguratorService.updateConfig({
      inactivityWeightPct: Number(inactivityWeightPct),
      npsScoreWeightPct: Number(npsScoreWeightPct),
      supportTicketWeightPct: Number(supportTicketWeightPct),
      highRiskCutoffScore: Number(highRiskCutoffScore),
    });

    addToast('success', 'Model Thresholds Saved', 'Updated churn risk algorithm weights and sensitivity cutoffs.');
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Churn Risk Scoring Algorithm Sensitivity & Threshold Configurator"
        subtitle="Configure feature weighting parameters (inactivity days, NPS detractor scores, support SLA breaches) and risk cutoff thresholds."
      />

      <Card title="Churn Risk Algorithm Model Parameters">
        <form onSubmit={handleSave} className="space-y-4 max-w-xl text-xs">
          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Inactivity Weight (%)"
              type="number"
              value={inactivityWeightPct}
              onChange={e => setInactivityWeightPct(Number(e.target.value))}
              required
            />
            <Input
              label="NPS Score Weight (%)"
              type="number"
              value={npsScoreWeightPct}
              onChange={e => setNpsScoreWeightPct(Number(e.target.value))}
              required
            />
            <Input
              label="Support SLA Weight (%)"
              type="number"
              value={supportTicketWeightPct}
              onChange={e => setSupportTicketWeightPct(Number(e.target.value))}
              required
            />
          </div>

          <Input
            label="High Churn Risk Cutoff Score (0-100)"
            type="number"
            value={highRiskCutoffScore}
            onChange={e => setHighRiskCutoffScore(Number(e.target.value))}
            required
          />

          <Button variant="primary" type="submit" leftIcon={<Save className="w-4 h-4" />}>
            Save Algorithm Weights
          </Button>
        </form>
      </Card>
    </div>
  );
};
