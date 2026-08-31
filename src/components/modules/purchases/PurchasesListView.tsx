import React, { useState, useMemo } from 'react';
import { PurchaseRecord, PurchaseFilterState } from '../../../types';
import { purchaseService } from '../../../services/purchaseService';
import { useNotifications, useModal } from '../../../hooks';
import { PageHeader, Table, Button, Badge, Card, Pagination, Modal } from '../../common';
import { CreatePurchaseModal } from './CreatePurchaseModal';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { Plus, Search, Eye, Download, ShoppingBag, CreditCard } from 'lucide-react';

export const PurchasesListView: React.FC = () => {
  const { addToast } = useNotifications();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<PurchaseFilterState>({ searchQuery: '', status: 'all', paymentMethod: 'all' });
  const [page, setPage] = useState(1);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const createModal = useModal();
  const invoiceModal = useModal<PurchaseRecord>();

  const activeFilters = useMemo(() => {
    return { ...filters, searchQuery };
  }, [filters, searchQuery]);

  const queryResult = useMemo(() => {
    return purchaseService.query(activeFilters, 'orderDate', 'desc', page, 10);
  }, [activeFilters, page, refreshTrigger]);

  const stats = useMemo(() => purchaseService.getSummaryStats(), [refreshTrigger]);

  const handleCreateOrder = (payload: any) => {
    const order = purchaseService.createPurchase(payload);
    addToast('success', 'Order Recorded', `Order #${order.orderNumber} created. Customer earned ${order.pointsEarned} loyalty points!`);
    createModal.close();
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'orderNumber',
      header: 'Order #',
      sortable: true,
      cell: (row: PurchaseRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white font-mono">{row.orderNumber}</span>
          <span className="text-[11px] text-slate-400 block">{formatDate(row.orderDate)}</span>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: PurchaseRecord) => (
        <div>
          <span className="font-semibold text-slate-900 dark:text-white">{row.customerName}</span>
          <span className="text-[11px] text-slate-400 block">{row.customerEmail}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row: PurchaseRecord) => (
        <Badge variant={row.status === 'completed' ? 'success' : 'warning'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'totalAmount',
      header: 'Total Amount',
      sortable: true,
      align: 'right' as const,
      cell: (row: PurchaseRecord) => (
        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalAmount)}</span>
      ),
    },
    {
      key: 'pointsEarned',
      header: 'Points Earned',
      align: 'right' as const,
      cell: (row: PurchaseRecord) => (
        <span className="font-bold text-emerald-600 dark:text-emerald-400">+{row.pointsEarned} pts</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right' as const,
      cell: (row: PurchaseRecord) => (
        <Button variant="ghost" size="sm" onClick={() => invoiceModal.open(row)} leftIcon={<Eye className="w-3.5 h-3.5" />}>
          Invoice
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Purchase & Order History"
        subtitle="Audit customer transaction history, issue points, and generate sales invoices."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={createModal.open}>
            Record New Order
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 rounded-xl">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 block">TOTAL REVENUE</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(stats.totalRevenue)}</span>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 rounded-xl">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 block">TOTAL ORDERS</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">{stats.totalOrders}</span>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 text-amber-600 dark:bg-amber-950/60 rounded-xl">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 block">POINTS ISSUED</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">+{stats.totalPointsIssued.toLocaleString()}</span>
          </div>
        </Card>
      </div>

      {/* Search & Table */}
      <Table
        columns={columns}
        data={queryResult.paginatedItems}
        keyExtractor={r => r.id}
      />

      <Pagination
        currentPage={queryResult.currentPage}
        totalPages={queryResult.totalPages}
        totalItems={queryResult.totalItems}
        pageSize={10}
        onPageChange={setPage}
      />

      {/* Create Order Modal */}
      <CreatePurchaseModal
        isOpen={createModal.isOpen}
        onClose={createModal.close}
        onSubmit={handleCreateOrder}
      />

      {/* Invoice Detail Modal */}
      {invoiceModal.data && (
        <Modal
          isOpen={invoiceModal.isOpen}
          onClose={invoiceModal.close}
          title={`Order Invoice: ${invoiceModal.data.orderNumber}`}
          maxWidth="md"
          footer={
            <Button variant="primary" onClick={() => window.print()}>
              Print Invoice
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="flex justify-between border-b pb-3">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">RetentionHub CRM</h4>
                <p className="text-slate-500">Flagship Retail & Online Store</p>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-indigo-600">{invoiceModal.data.orderNumber}</span>
                <p className="text-slate-500">{formatDate(invoiceModal.data.orderDate)}</p>
              </div>
            </div>

            <div>
              <span className="font-bold text-slate-500 uppercase text-[10px]">BILLED TO</span>
              <p className="font-bold text-slate-900 dark:text-white">{invoiceModal.data.customerName}</p>
              <p className="text-slate-500">{invoiceModal.data.customerEmail}</p>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-[10px] uppercase font-bold text-slate-500 p-2">
                  <tr>
                    <th className="p-2">Item</th>
                    <th className="p-2 text-right">Qty</th>
                    <th className="p-2 text-right">Price</th>
                    <th className="p-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {invoiceModal.data.items.map(item => (
                    <tr key={item.id}>
                      <td className="p-2 font-medium">{item.productName}</td>
                      <td className="p-2 text-right">{item.quantity}</td>
                      <td className="p-2 text-right">${item.unitPrice.toFixed(2)}</td>
                      <td className="p-2 text-right font-bold">${item.totalPrice.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-1 text-right pt-2 border-t font-medium">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${invoiceModal.data.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>${invoiceModal.data.taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-white pt-1">
                <span>Grand Total:</span>
                <span>${invoiceModal.data.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
