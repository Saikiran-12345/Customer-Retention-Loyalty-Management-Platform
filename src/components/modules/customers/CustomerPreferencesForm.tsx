import React, { useState } from 'react';
import { CustomerPreferences } from '../../../types';
import { Card } from '../../common/Card';
import { Select } from '../../common/Select';
import { Button } from '../../common/Button';
import { Save, Bell, Mail, Phone, Smartphone } from 'lucide-react';

export interface CustomerPreferencesFormProps {
  initialPreferences: CustomerPreferences;
  onSavePreferences: (prefs: CustomerPreferences) => void;
}

export const CustomerPreferencesForm: React.FC<CustomerPreferencesFormProps> = ({
  initialPreferences,
  onSavePreferences,
}) => {
  const [prefs, setPrefs] = useState<CustomerPreferences>(
    initialPreferences || {
      preferredChannel: 'email',
      marketingOptIn: true,
      productCategories: ['Electronics', 'Apparel'],
      loyaltyNotifications: true,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePreferences(prefs);
  };

  return (
    <Card title="Communication & Marketing Preferences">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <Select
          label="Preferred Communication Channel"
          value={prefs.preferredChannel}
          onChange={e => setPrefs({ ...prefs, preferredChannel: e.target.value as any })}
          options={[
            { label: 'Email Newsletter & Alerts', value: 'email' },
            { label: 'SMS Text Message', value: 'sms' },
            { label: 'Phone Call Outreach', value: 'phone' },
            { label: 'Mobile App Notification', value: 'app' },
          ]}
        />

        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={prefs.marketingOptIn}
              onChange={e => setPrefs({ ...prefs, marketingOptIn: e.target.checked })}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Opted-in to Promotional Campaign Communications</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={prefs.loyaltyNotifications}
              onChange={e => setPrefs({ ...prefs, loyaltyNotifications: e.target.checked })}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Receive Points Expiration & Tier Upgrade Notifications</span>
          </label>
        </div>

        <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
          Save Preferences
        </Button>
      </form>
    </Card>
  );
};
