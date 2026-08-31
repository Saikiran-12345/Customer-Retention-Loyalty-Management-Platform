import React from 'react';
import { PageHeader, Card, Button, Input, Select } from '../../common';
import { useSettings, useNotifications } from '../../../hooks';
import { Settings as SettingsIcon, Save, Moon, Sun } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, toggleTheme } = useSettings();
  const { addToast } = useNotifications();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Settings Saved', 'Application configuration updated successfully.');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Platform Settings" subtitle="Configure system currency, theme, retention rules, and notification preferences." />

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <Card title="General Preferences">
          <div className="space-y-4 text-xs">
            <Input
              label="Company / Store Name"
              value={settings.companyName}
              onChange={e => updateSettings({ companyName: e.target.value })}
            />
            <div className="flex items-center justify-between pt-2 border-t">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Theme Mode</span>
                <span className="text-slate-500">Switch between light and dark interface theme</span>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={toggleTheme}>
                {settings.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span className="capitalize">{settings.theme} Mode</span>
              </Button>
            </div>
          </div>
        </Card>

        <Card title="Loyalty Program Thresholds">
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Points Earn Rate (per $1 spent)"
                type="number"
                value={settings.loyalty.pointsEarnRate}
                onChange={e => updateSettings({ loyalty: { ...settings.loyalty, pointsEarnRate: Number(e.target.value) } })}
              />
              <Input
                label="Points Expiration Days"
                type="number"
                value={settings.loyalty.pointsExpiryDays}
                onChange={e => updateSettings({ loyalty: { ...settings.loyalty, pointsExpiryDays: Number(e.target.value) } })}
              />
            </div>
          </div>
        </Card>

        <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
          Save Configuration
        </Button>
      </form>
    </div>
  );
};
