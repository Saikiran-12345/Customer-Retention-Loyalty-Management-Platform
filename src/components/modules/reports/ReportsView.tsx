import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Select } from '../../common';
import { reportService } from '../../../services/reportService';
import { ReportType } from '../../../types';
import { exportToCSV } from '../../../utils/exportImport';
import { useNotifications } from '../../../hooks';
import { FileText, Download, Printer } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { addToast } = useNotifications();
  const [reportType, setReportType] = useState<ReportType>('customer_summary');

  const reportData = useMemo(() => {
    return reportService.generateReportData({
      id: 'rep-1',
      name: 'Custom Report',
      type: reportType,
      description: 'Report dataset',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      includeCharts: false,
      selectedColumns: [],
      sortBy: 'name',
      sortOrder: 'asc',
    });
  }, [reportType]);

  const handleExportCSV = () => {
    exportToCSV(reportData.rows, `${reportType}-report.csv`);
    addToast('success', 'Report Exported', 'CSV report downloaded.');
  };

  const handlePrint = () => {
    window.print();
  };

  const columns = reportData.columns.map(col => ({
    key: col.key,
    header: col.label,
    cell: (row: any) => <span>{row[col.key]}</span>,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Custom Report Builder"
        subtitle="Generate printable and exportable reports across customer LTV, sales, loyalty, retention, and feedback."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" leftIcon={<Printer className="w-4 h-4" />} onClick={handlePrint}>
              Print Layout
            </Button>
            <Button variant="primary" size="sm" leftIcon={<Download className="w-4 h-4" />} onClick={handleExportCSV}>
              Export CSV
            </Button>
          </div>
        }
      />

      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">SELECT REPORT MODULE:</label>
          <Select
            value={reportType}
            onChange={e => setReportType(e.target.value as ReportType)}
            options={[
              { label: 'Customer Directory & LTV Report', value: 'customer_summary' },
              { label: 'Purchase History & Revenue Audit', value: 'purchase_analytics' },
              { label: 'Loyalty Program Audit Report', value: 'loyalty_performance' },
              { label: 'Retention & Churn Risk Audit Report', value: 'retention_cohort' },
              { label: 'Customer Feedback & CSAT/NPS Audit', value: 'feedback_nps' },
              { label: 'Campaign Performance & ROI Report', value: 'campaign_roi' },
            ]}
          />
        </div>
      </Card>

      {/* Summary KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.entries(reportData.summaryMetrics).map(([key, val]) => (
          <Card key={key} className="p-4">
            <span className="text-xs text-slate-400 uppercase font-semibold block">{key}</span>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">
              {typeof val === 'number' && val > 100 ? val.toLocaleString() : val}
            </span>
          </Card>
        ))}
      </div>

      <Card title={reportData.title} subtitle={`Generated on ${reportData.generatedAt}`}>
        <Table columns={columns} data={reportData.rows} keyExtractor={(row: any, idx?: number) => `r-${idx || Math.random()}`} />
      </Card>
    </div>
  );
};
