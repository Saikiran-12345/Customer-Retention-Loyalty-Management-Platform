import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Select, Input, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { buildCustomReportDataset, GeneratedReportResult } from '../../../utils/reportQueryEngine';
import { exportToCSV, exportToJSON } from '../../../utils/exportImport';
import { useNotifications } from '../../../hooks';
import { Download, Filter, Table as TableIcon, FileText } from 'lucide-react';

export const AdvancedReportQueryEngineView: React.FC = () => {
  const { addToast } = useNotifications();
  const customers = useMemo(() => customerService.getAll(), []);
  const purchases = useMemo(() => purchaseService.getAll(), []);

  const [minSpend, setMinSpend] = useState<number>(0);
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [exportFormat, setExportFormat] = useState<'csv' | 'json'>('csv');

  const reportResult: GeneratedReportResult = useMemo(() => {
    return buildCustomReportDataset(customers, purchases, {
      includedTiers: selectedTier === 'all' ? [] : [selectedTier],
      minSpend: Number(minSpend),
      selectedColumns: ['customerCode', 'firstName', 'lastName', 'email', 'loyaltyTier', 'totalSpend', 'loyaltyPoints'],
    });
  }, [customers, purchases, selectedTier, minSpend]);

  const handleExport = () => {
    if (exportFormat === 'csv') {
      exportToCSV(reportResult.rows, 'custom-crm-report.csv', ['customerCode', 'firstName', 'lastName', 'email', 'loyaltyTier', 'totalSpend', 'loyaltyPoints']);
    } else {
      exportToJSON(reportResult.rows, 'custom-crm-report.json');
    }
    addToast('success', 'Report Exported', `Downloaded ${reportResult.totalRows} report rows.`);
  };

  const columns = [
    {
      key: 'customerCode',
      header: 'Customer Code',
      sortable: true,
      cell: (row: any) => <span className="font-mono font-bold text-slate-900 dark:text-white">{row.customerCode}</span>,
    },
    {
      key: 'firstName',
      header: 'Customer Name',
      cell: (row: any) => <span>{row.firstName} {row.lastName}</span>,
    },
    {
      key: 'loyaltyTier',
      header: 'Tier',
      cell: (row: any) => <Badge variant="primary" size="sm">{row.loyaltyTier}</Badge>,
    },
    {
      key: 'totalSpend',
      header: 'Total Spend',
      align: 'right' as const,
      cell: (row: any) => <span className="font-bold text-emerald-600">${row.totalSpend}</span>,
    },
    {
      key: 'loyaltyPoints',
      header: 'Points',
      align: 'right' as const,
      cell: (row: any) => <span className="font-bold text-indigo-600">{row.loyaltyPoints} pts</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Custom Report Dataset Query Engine"
        subtitle="Build custom dataset queries, filter by tier thresholds, and export reports in CSV or JSON."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Download className="w-4 h-4" />} onClick={handleExport}>
            Export Dataset
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-3">
          <span className="text-xs text-slate-400 block">TOTAL ROWS</span>
          <span className="text-xl font-bold text-indigo-600">{reportResult.totalRows}</span>
        </Card>
        <Card className="p-3">
          <span className="text-xs text-slate-400 block">AGGREGATE SPEND</span>
          <span className="text-xl font-bold text-emerald-600">${reportResult.aggregateTotalSpend}</span>
        </Card>
        <Card className="p-3">
          <span className="text-xs text-slate-400 block">AVERAGE SPEND / MEMBER</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white">${reportResult.averageSpendPerRow}</span>
        </Card>
      </div>

      <Card title="Custom Report Query Parameters">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <Select
            label="Filter Loyalty Tier"
            value={selectedTier}
            onChange={e => setSelectedTier(e.target.value)}
            options={[
              { label: 'All Loyalty Tiers', value: 'all' },
              { label: 'Bronze Tier', value: 'Bronze' },
              { label: 'Silver Tier', value: 'Silver' },
              { label: 'Gold Tier', value: 'Gold' },
              { label: 'Platinum Tier', value: 'Platinum' },
              { label: 'Diamond Tier', value: 'Diamond' },
            ]}
          />
          <Input
            label="Minimum Spend Threshold ($)"
            type="number"
            value={minSpend}
            onChange={e => setMinSpend(Number(e.target.value))}
          />
          <Select
            label="Export Format"
            value={exportFormat}
            onChange={e => setExportFormat(e.target.value as any)}
            options={[
              { label: 'CSV Spreadsheet (.csv)', value: 'csv' },
              { label: 'JSON Data File (.json)', value: 'json' },
            ]}
          />
        </div>
      </Card>

      <Card title="Generated Report Dataset Results">
        <Table columns={columns} data={reportResult.rows} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
