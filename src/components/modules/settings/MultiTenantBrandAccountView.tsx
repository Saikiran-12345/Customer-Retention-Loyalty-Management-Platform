import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { multiTenantBrandAccountService, EnterpriseBrandTenant } from '../../../services/multiTenantBrandAccountService';
import { formatCurrency } from '../../../utils/formatters';
import { useNotifications, useModal } from '../../../hooks';
import { Building2, Plus, Globe, Shield } from 'lucide-react';

export const MultiTenantBrandAccountView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tenants = useMemo(() => multiTenantBrandAccountService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [brandName, setBrandName] = useState('');
  const [domainName, setDomainName] = useState('');
  const [subscriptionPlan, setSubscriptionPlan] = useState<EnterpriseBrandTenant['subscriptionPlan']>('enterprise_starter');

  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    multiTenantBrandAccountService.createTenant({
      brandName: brandName.trim(),
      domainName: domainName.trim() || `${brandName.toLowerCase().replace(/\s+/g, '')}.com`,
      subscriptionPlan,
      isActive: true,
    });

    addToast('success', 'Tenant Brand Created', `Saved multi-tenant brand account "${brandName}".`);
    addModal.close();
    setBrandName('');
    setDomainName('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'brandName',
      header: 'Enterprise Brand Tenant Name',
      sortable: true,
      cell: (row: EnterpriseBrandTenant) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.brandName}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.domainName}</span>
        </div>
      ),
    },
    {
      key: 'subscriptionPlan',
      header: 'Plan Tier',
      cell: (row: EnterpriseBrandTenant) => (
        <Badge variant="primary" size="sm">
          {row.subscriptionPlan.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'totalActiveCustomers',
      header: 'Active Customers',
      align: 'center' as const,
      cell: (row: EnterpriseBrandTenant) => <span className="font-bold font-mono text-indigo-600">{row.totalActiveCustomers}</span>,
    },
    {
      key: 'monthlyPointsIssued',
      header: 'Monthly Points Issued',
      align: 'center' as const,
      cell: (row: EnterpriseBrandTenant) => <span className="font-mono text-slate-500">{row.monthlyPointsIssued} pts</span>,
    },
    {
      key: 'monthlyRevenueAttributed',
      header: 'Monthly Revenue',
      align: 'right' as const,
      cell: (row: EnterpriseBrandTenant) => <span className="font-bold text-emerald-600">{formatCurrency(row.monthlyRevenueAttributed)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Tenant Enterprise Brand Account & Organization Management"
        subtitle="Manage white-label multi-tenant brand accounts, domain isolation, customer counts, and revenue attribution."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Brand Tenant
          </Button>
        }
      />

      <Card title="Multi-Tenant Brand Accounts Table">
        <Table columns={columns} data={tenants} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Multi-Tenant Brand Account"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTenant}>
              Save Tenant
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTenant} className="space-y-3 text-xs">
          <Input label="Brand Organization Name" value={brandName} onChange={e => setBrandName(e.target.value)} required />
          <Input label="Primary Custom Domain" value={domainName} onChange={e => setDomainName(e.target.value)} placeholder="brand.com" />
          <Select
            label="Enterprise Plan Tier"
            value={subscriptionPlan}
            onChange={e => setSubscriptionPlan(e.target.value as any)}
            options={[
              { label: 'Enterprise Starter Plan', value: 'enterprise_starter' },
              { label: 'Enterprise Growth Plan', value: 'enterprise_growth' },
              { label: 'Enterprise Unlimited Plan', value: 'enterprise_unlimited' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
