import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { currencyPointsExchangeService, CurrencyExchangeRateRule } from '../../../services/currencyPointsExchangeService';
import { useNotifications, useModal } from '../../../hooks';
import { Globe, Plus, DollarSign, Coins } from 'lucide-react';

export const CurrencyPointsExchangeView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const rules = useMemo(() => currencyPointsExchangeService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [currencyCode, setCurrencyCode] = useState('');
  const [currencySymbol, setCurrencySymbol] = useState('$');
  const [pointsEarnedPerUnitCurrency, setPointsEarnedPerUnitCurrency] = useState(1.0);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currencyCode.trim()) return;

    currencyPointsExchangeService.createRule({
      currencyCode: currencyCode.trim().toUpperCase(),
      currencySymbol: currencySymbol.trim() || '$',
      pointsEarnedPerUnitCurrency: Number(pointsEarnedPerUnitCurrency),
      monetaryValuePer1000Points: 20.0,
      isActive: true,
    });

    addToast('success', 'Exchange Rule Saved', `Saved multi-currency exchange rate rule "${currencyCode}".`);
    addModal.close();
    setCurrencyCode('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'currencyCode',
      header: 'Currency ISO Code',
      sortable: true,
      cell: (row: CurrencyExchangeRateRule) => (
        <span className="font-bold font-mono text-slate-900 dark:text-white">{row.currencySymbol} {row.currencyCode}</span>
      ),
    },
    {
      key: 'pointsEarnedPerUnitCurrency',
      header: 'Points Earning Rate',
      align: 'center' as const,
      cell: (row: CurrencyExchangeRateRule) => (
        <span className="font-bold font-mono text-indigo-600">{row.pointsEarnedPerUnitCurrency} pts / 1 {row.currencyCode}</span>
      ),
    },
    {
      key: 'monetaryValuePer1000Points',
      header: 'Yield Per 1,000 Pts',
      align: 'right' as const,
      cell: (row: CurrencyExchangeRateRule) => (
        <span className="font-bold font-mono text-emerald-600">
          {row.currencySymbol}{row.monetaryValuePer1000Points}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Currency Loyalty Points Exchange & Conversion Rates"
        subtitle="Manage international currency point earning ratios (USD, EUR, GBP, CAD, AUD, JPY) and yield redemptions."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Currency Rate
          </Button>
        }
      />

      <Card title="Multi-Currency Points Exchange Table">
        <Table columns={columns} data={rules} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Currency Exchange Rate"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateRule}>
              Save Currency
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
          <Input label="Currency ISO Code (e.g. AUD)" value={currencyCode} onChange={e => setCurrencyCode(e.target.value)} required />
          <Input label="Currency Symbol (e.g. A$)" value={currencySymbol} onChange={e => setCurrencySymbol(e.target.value)} required />
          <Input
            label="Points Earned Per 1 Currency Unit"
            type="number"
            step="0.1"
            value={pointsEarnedPerUnitCurrency}
            onChange={e => setPointsEarnedPerUnitCurrency(Number(e.target.value))}
            required
          />
        </form>
      </Modal>
    </div>
  );
};
