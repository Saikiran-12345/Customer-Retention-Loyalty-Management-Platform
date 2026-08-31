import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { organizationRbacPermissionService, SystemUserRole } from '../../../services/organizationRbacPermissionService';
import { Shield, Lock, Users, Key } from 'lucide-react';

export const OrganizationRbacPermissionView: React.FC = () => {
  const roles = useMemo(() => organizationRbacPermissionService.getAll(), []);

  const columns = [
    {
      key: 'roleName',
      header: 'RBAC Permission Role Name',
      sortable: true,
      cell: (row: SystemUserRole) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.roleName}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'canManageCustomers',
      header: 'Customer Profiles',
      align: 'center' as const,
      cell: (row: SystemUserRole) => (
        <Badge variant={row.canManageCustomers ? 'success' : 'default'} size="sm">
          {row.canManageCustomers ? 'FULL ACCESS' : 'NO ACCESS'}
        </Badge>
      ),
    },
    {
      key: 'canManageLoyaltyRules',
      header: 'Loyalty Rules',
      align: 'center' as const,
      cell: (row: SystemUserRole) => (
        <Badge variant={row.canManageLoyaltyRules ? 'primary' : 'default'} size="sm">
          {row.canManageLoyaltyRules ? 'CONFIGURABLE' : 'NO ACCESS'}
        </Badge>
      ),
    },
    {
      key: 'assignedUserCount',
      header: 'Assigned Users',
      align: 'right' as const,
      cell: (row: SystemUserRole) => <span className="font-bold font-mono text-indigo-600">{row.assignedUserCount} users</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Organization Role-Based Access Control (RBAC) & System Permissions"
        subtitle="Manage user role definitions, granular domain permissions, and staff security access matrix."
      />

      <Card title="System User RBAC Roles Table">
        <Table columns={columns} data={roles} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
