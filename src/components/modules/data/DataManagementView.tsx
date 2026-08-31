import React, { useState } from 'react';
import { PageHeader, Card, Button, ConfirmDialog } from '../../common';
import { exportToJSON } from '../../../utils/exportImport';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { loyaltyService } from '../../../services/loyaltyService';
import { settingsService } from '../../../services/settingsService';
import { useNotifications, useModal } from '../../../hooks';
import { Database, Download, Upload, RotateCcw, AlertTriangle } from 'lucide-react';

export const DataManagementView: React.FC = () => {
  const { addToast } = useNotifications();
  const resetConfirm = useModal();

  const handleExportFullJSON = () => {
    const backup = {
      customers: customerService.getAll(),
      purchases: purchaseService.getAll(),
      loyaltyTransactions: loyaltyService.getPointsHistory(),
      rewards: loyaltyService.getRewards(),
      exportedAt: new Date().toISOString(),
    };

    exportToJSON(backup, 'crm-full-backup.json');
    addToast('success', 'Backup Exported', 'Full JSON backup downloaded.');
  };

  const handleResetData = () => {
    settingsService.resetToDefaults();
    addToast('info', 'Demo Data Reset', 'Reset all local storage to initial demo dataset.');
    resetConfirm.close();
    setTimeout(() => window.location.reload(), 400);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Data Import & Export Management"
        subtitle="Manage CRM system data backups, export full JSON archives, or reset demo state."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Export System Backup" subtitle="Download full dataset as JSON file for offline archival">
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-400">
              Exports all customer profiles, order histories, points transactions, rewards catalog, and retention logs into a single structured JSON file.
            </p>
            <Button variant="primary" leftIcon={<Download className="w-4 h-4" />} onClick={handleExportFullJSON}>
              Export Full Backup (JSON)
            </Button>
          </div>
        </Card>

        <Card title="Reset Demo Data" subtitle="Restore initial seed dataset and clear local storage edits">
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-400">
              Reverts all modified customer profiles, rewards, and orders back to default seed records.
            </p>
            <Button variant="danger" leftIcon={<RotateCcw className="w-4 h-4" />} onClick={resetConfirm.open}>
              Reset Demo Seed Data
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        isOpen={resetConfirm.isOpen}
        onClose={resetConfirm.close}
        onConfirm={handleResetData}
        title="Reset Demo Data"
        message="Are you sure you want to reset all local storage data back to original seed defaults?"
      />
    </div>
  );
};
