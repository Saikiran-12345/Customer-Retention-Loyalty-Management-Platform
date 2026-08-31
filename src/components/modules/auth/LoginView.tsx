import React, { useState } from 'react';
import { useAuth, useNotifications } from '../../../hooks';
import { Button, Input, Select, Card } from '../../common';
import { Sparkles, ShieldCheck, Lock } from 'lucide-react';
import { UserRole } from '../../../types';

export const LoginView: React.FC = () => {
  const { login } = useAuth();
  const { addToast } = useNotifications();
  const [email, setEmail] = useState('sarah.jenkins@loyaltycrm.com');
  const [role, setRole] = useState<UserRole>('admin');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login(email, role);
      addToast('success', 'Logged in successfully', `Welcome back, ${email.split('@')[0]}!`);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-600/30 mb-3">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">RetentionHub CRM</h1>
          <p className="text-sm text-slate-400 mt-1">Customer Retention & Loyalty Management Platform</p>
        </div>

        <Card className="shadow-2xl border-slate-800 bg-slate-900/90 text-white">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800 text-sm font-semibold text-slate-300">
              <Lock className="w-4 h-4 text-indigo-400" />
              <span>Demo Authentication</span>
            </div>

            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
              placeholder="user@example.com"
            />

            <Select
              label="Select Demo Role"
              value={role}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRole(e.target.value as UserRole)}
              options={[
                { label: 'Administrator (Full Access)', value: 'admin' },
                { label: 'Loyalty Manager', value: 'manager' },
                { label: 'Customer Success Agent', value: 'agent' },
                { label: 'Analytics Analyst', value: 'analyst' },
              ]}
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                className="w-full py-2.5"
                isLoading={isLoading}
                leftIcon={<ShieldCheck className="w-4 h-4" />}
              >
                Sign In to Platform
              </Button>
            </div>

            <p className="text-xs text-center text-slate-500 mt-3">
              This is a standalone local demo application. No external credentials required.
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
};
