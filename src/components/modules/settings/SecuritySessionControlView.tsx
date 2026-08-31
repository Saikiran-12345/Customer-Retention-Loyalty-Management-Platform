import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { securitySessionControlService, UserSessionItem } from '../../../services/securitySessionControlService';
import { useNotifications } from '../../../hooks';
import { ShieldCheck, LogOut, Laptop, Lock } from 'lucide-react';

export const SecuritySessionControlView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const sessions = useMemo(() => securitySessionControlService.getAll(), [refreshTrigger]);

  const handleTerminate = (id: string, user: string) => {
    securitySessionControlService.terminateSession(id);
    addToast('warning', 'Session Revoked', `Terminated active login session for ${user}.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'userName',
      header: 'Staff User Account',
      sortable: true,
      cell: (row: UserSessionItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.userName}</span>
          <span className="text-[11px] text-slate-400">{row.userRole}</span>
        </div>
      ),
    },
    {
      key: 'browserDevice',
      header: 'Browser & OS Device',
      cell: (row: UserSessionItem) => <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{row.browserDevice}</span>,
    },
    {
      key: 'ipAddress',
      header: 'Login IP',
      align: 'center' as const,
      cell: (row: UserSessionItem) => <span className="font-mono text-xs text-slate-400">{row.ipAddress}</span>,
    },
    {
      key: 'isSessionActive',
      header: 'Session Status',
      align: 'right' as const,
      cell: (row: UserSessionItem) =>
        row.isSessionActive ? (
          <Button variant="outline" size="sm" onClick={() => handleTerminate(row.id, row.userName)}>
            Revoke Session
          </Button>
        ) : (
          <Badge variant="danger" size="sm">
            TERMINATED
          </Badge>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff User Active Security Sessions & Revocation Control"
        subtitle="Audit logged-in staff sessions, browser device strings, IP locations, and force-terminate unauthorized logins."
      />

      <Card title="Active User Sessions Table">
        <Table columns={columns} data={sessions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
