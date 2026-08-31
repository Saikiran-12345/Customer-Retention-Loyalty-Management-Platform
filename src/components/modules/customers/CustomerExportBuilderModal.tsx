import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Select } from '../../common/Select';
import { customerService } from '../../../services/customerService';
import { exportToCSV, exportToJSON } from '../../../utils/exportImport';
import { useNotifications } from '../../../hooks';
import { Download, FileCode, Table } from 'lucide-react';

export interface CustomerExportBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerExportBuilderModal: React.FC<CustomerExportBuilderModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addToast } = useNotifications();
  const [exportFormat, setExportFormat] = useState<'csv' | 'json'>('csv');
  const [selectedFields, setSelectedFields] = useState<Record<string, boolean>>({
    customerCode: true,
    firstName: true,
    lastName: true,
    email: true,
    phone: true,
    status: true,
    loyaltyTier: true,
    loyaltyPoints: true,
    totalSpend: true,
    churnRiskScore: true,
    registrationDate: true,
  });

  const availableFields = [
    { key: 'customerCode', label: 'Customer Code' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email Address' },
    { key: 'phone', label: 'Phone Number' },
    { key: 'status', label: 'Status' },
    { key: 'loyaltyTier', label: 'Loyalty Tier' },
    { key: 'loyaltyPoints', label: 'Points Balance' },
    { key: 'totalSpend', label: 'Total Spend' },
    { key: 'totalPurchases', label: 'Orders Count' },
    { key: 'churnRiskScore', label: 'Churn Risk Score' },
    { key: 'engagementScore', label: 'Engagement Index' },
    { key: 'registrationDate', label: 'Registration Date' },
  ];

  const handleToggleField = (key: string) => {
    setSelectedFields(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExecuteExport = () => {
    const customers = customerService.getAll();
    const activeKeys = Object.keys(selectedFields).filter(k => selectedFields[k]);

    if (activeKeys.length === 0) {
      addToast('warning', 'Selection Required', 'Please select at least one field to export.');
      return;
    }

    if (exportFormat === 'csv') {
      const headers = activeKeys.map(k => availableFields.find(f => f.key === k)?.label || k);
      exportToCSV(customers, 'customer-export-custom.csv', activeKeys, headers);
    } else {
      const filtered = customers.map(c => {
        const obj: Record<string, any> = {};
        activeKeys.forEach(k => {
          obj[k] = (c as any)[k];
        });
        return obj;
      });
      exportToJSON(filtered, 'customer-export-custom.json');
    }

    addToast('success', 'Export Completed', `Successfully exported ${customers.length} customer records.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Custom Customer Export Builder"
      maxWidth="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleExecuteExport} leftIcon={<Download className="w-4 h-4" />}>
            Generate & Download
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <Select
          label="Export File Format"
          value={exportFormat}
          onChange={e => setExportFormat(e.target.value as any)}
          options={[
            { label: 'CSV File (.csv)', value: 'csv' },
            { label: 'JSON Data File (.json)', value: 'json' },
          ]}
        />

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-2">
            Select Customer Fields to Include
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
            {availableFields.map(f => (
              <label key={f.key} className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={!!selectedFields[f.key]}
                  onChange={() => handleToggleField(f.key)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-slate-700 dark:text-slate-300">{f.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
