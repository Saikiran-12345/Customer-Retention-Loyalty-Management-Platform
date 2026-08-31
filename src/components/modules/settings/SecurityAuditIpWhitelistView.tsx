import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { securityAuditIpWhitelistService, IpWhitelistRule } from '../../../services/securityAuditIpWhitelistService';
import { useNotifications, useModal } from '../../../hooks';
import { ShieldCheck, Plus, Lock, Globe } from 'lucide-react';

export const SecurityAuditIpWhitelistView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => securityAuditIpWhitelistService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [ipAddressCidr, setIpAddressCidr] = useState('');
  const [labelDescription, setLabelDescription] = useState('');
  const [allowedRoleAccess, setAllowedRoleAccess] = useState<IpWhitelistRule['allowedRoleAccess']>('all');

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipAddressCidr.trim()) return;

    securityAuditIpWhitelistService.createRule({
      ipAddressCidr: ipAddressCidr.trim(),
      labelDescription: labelDescription.trim() || 'Office IP',
      allowedRoleAccess,
      isActive: true,
    });

    addToast('success', 'IP Whitelisted', `Whitelisted IP range "${ipAddressCidr}".`);
    addModal.close();
    setIpAddressCidr('');
    setLabelDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'ipAddressCidr',
      header: 'Whitelisted IP CIDR Range',
      sortable: true,
      cell: (row: IpWhitelistRule) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.ipAddressCidr}</span>
          <span className="text-[11px] text-slate-400">{row.labelDescription}</span>
        </div>
      ),
    },
    {
      key: 'allowedRoleAccess',
      header: 'Role Access Level',
      cell: (row: IpWhitelistRule) => (
        <Badge variant="primary" size="sm">
          {row.allowedRoleAccess.toUpperCase()} ACCESS
        </Badge>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: IpWhitelistRule) => (
        <Badge variant="success" size="sm">
          ACTIVE WHITELIST
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise System Security Audit & IP Address Whitelist Matrix"
        subtitle="Manage allowed IP CIDR ranges for staff access, admin portal restrictions, and security audit logs."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Whitelist IP
          </Button>
        }
      />

      <Card title="Security Whitelisted IP Ranges Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Whitelist IP Address CIDR Range"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Whitelist IP
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="IP CIDR Address Range" value={ipAddressCidr} onChange={e => setIpAddressCidr(e.target.value)} required placeholder="192.168.1.0/24" />
          <Input label="Label / Location Description" value={labelDescription} onChange={e => setLabelDescription(e.target.value)} required placeholder="Headquarters Office Subnet" />
          <Select
            label="Allowed Role Access"
            value={allowedRoleAccess}
            onChange={e => setAllowedRoleAccess(e.target.value as any)}
            options={[
              { label: 'All Roles Allowed', value: 'all' },
              { label: 'Staff & Managers Only', value: 'staff' },
              { label: 'System Admins Only', value: 'admin' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
