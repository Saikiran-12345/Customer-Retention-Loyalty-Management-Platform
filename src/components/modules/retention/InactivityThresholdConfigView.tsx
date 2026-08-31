import React, { useState } from 'react';
import { PageHeader, Card, Button, Input } from '../../common';
import { useSettings, useNotifications } from '../../../hooks';
import { Save, AlertTriangle } from 'lucide-react';

export const InactivityThresholdConfigView: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { addToast } = useNotifications();

  const [atRiskDays, setAtRiskDays] = useState(settings.retention.atRiskInactivityDays);
  const [churnedDays, setChurnedDays] = useState(settings.retention.churnedInactivityDays);
  const [autoFollowup, setAutoFollowup] = useState(settings.retention.autoCreateFollowupForAtRisk);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      retention: {
        ...settings.retention,
        atRiskInactivityDays: Number(atRiskDays),
        churnedInactivityDays: Number(churnedDays),
        autoCreateFollowupForAtRisk: autoFollowup,
      },
    });
    addToast('success', 'Thresholds Updated', 'Saved retention inactivity rule thresholds.');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Retention Inactivity Rule Configuration" subtitle="Configure threshold parameters for automatically flagging at-risk and churned accounts." />

      <Card title="Inactivity Trigger Thresholds">
        <form onSubmit={handleSave} className="space-y-4 text-xs max-w-xl">
          <Input
            label="At-Risk Inactivity Period (Days)"
            type="number"
            value={atRiskDays}
            onChange={e => setAtRiskDays(Number(e.target.value))}
            helperText="Customers with no purchase order exceeding this day count will be flagged as At Risk."
          />

          <Input
            label="Churned Inactivity Period (Days)"
            type="number"
            value={churnedDays}
            onChange={e => setChurnedDays(Number(e.target.value))}
            helperText="Customers with no purchase order exceeding this day count will be flagged as Churned."
          />

          <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={autoFollowup}
              onChange={e => setAutoFollowup(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Automatically create high-priority follow-up task when a customer reaches At-Risk status</span>
          </label>

          <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
            Save Rule Thresholds
          </Button>
        </form>
      </Card>
    </div>
  );
};
