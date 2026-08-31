import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { enterpriseDataWarehouseSyncService, DataWarehouseSyncItem } from '../../../services/enterpriseDataWarehouseSyncService';
import { Database, RefreshCw, Cpu, CheckCircle2 } from 'lucide-react';

export const EnterpriseDataWarehouseSyncView: React.FC = () => {
  const syncs = useMemo(() => enterpriseDataWarehouseSyncService.getAll(), []);

  const columns = [
    {
      key: 'warehouseType',
      header: 'Enterprise Data Warehouse Hub',
      sortable: true,
      cell: (row: DataWarehouseSyncItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.warehouseType}</span>,
    },
    {
      key: 'syncMode',
      header: 'ETL Pipeline Mode',
      cell: (row: DataWarehouseSyncItem) => (
        <Badge variant="primary" size="sm">
          {row.syncMode.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'recordsSyncedToday',
      header: 'Records Synced Today',
      align: 'center' as const,
      cell: (row: DataWarehouseSyncItem) => <span className="font-bold font-mono text-indigo-600">{row.recordsSyncedToday.toLocaleString()} records</span>,
    },
    {
      key: 'syncStatus',
      header: 'Pipeline Health',
      align: 'right' as const,
      cell: (row: DataWarehouseSyncItem) => (
        <Badge variant="success" size="sm">
          HEALTHY PIPELINE
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Data Warehouse ETL & Real-Time Sync Pipeline Center"
        subtitle="Manage real-time CDC data warehouse sync connectors for Snowflake, BigQuery, Redshift, and Databricks."
      />

      <Card title="Data Warehouse Pipelines Table">
        <Table columns={columns} data={syncs} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
