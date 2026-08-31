import React, { useState, useMemo } from 'react';
import {
  Customer,
  CustomerFilterState,
  CustomerSortOption,
  CustomerStatus,
  CustomerSegmentType,
  LoyaltyTierName,
} from '../../../types';
import { customerService } from '../../../services/customerService';
import { useDebounce, usePagination, useNotifications, useModal } from '../../../hooks';
import { PageHeader, Table, Button, Input, Select, Badge, Card, Pagination, ConfirmDialog } from '../../common';
import { CustomerFormModal } from './CustomerFormModal';
import { CustomerDetailModal } from './CustomerDetailModal';
import { formatCurrency, formatDate, formatNumber } from '../../../utils/formatters';
import { exportToCSV } from '../../../utils/exportImport';
import {
  Plus,
  Search,
  Filter,
  Download,
  Grid,
  List as ListIcon,
  Trash2,
  Edit,
  Eye,
  Mail,
  Phone,
  Award,
} from 'lucide-react';

export const CustomerListView: React.FC = () => {
  const { addToast } = useNotifications();
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 250);

  const [filters, setFilters] = useState<CustomerFilterState>({
    searchQuery: '',
    status: 'all',
    segment: 'all',
    loyaltyTier: 'all',
    tags: [],
  });

  const [sortOption, setSortOption] = useState<CustomerSortOption>({
    field: 'registrationDate',
    order: 'desc',
  });

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Modals
  const formModal = useModal<Customer>();
  const detailModal = useModal<Customer>();
  const deleteConfirm = useModal<Customer>();

  const activeFilters = useMemo(() => {
    return { ...filters, searchQuery: debouncedSearch };
  }, [filters, debouncedSearch]);

  const queryResult = useMemo(() => {
    return customerService.query(activeFilters, sortOption, page, pageSize);
  }, [activeFilters, sortOption, page, pageSize, refreshTrigger]);

  const handleCreateOrUpdate = (data: any) => {
    if (formModal.data) {
      customerService.update(formModal.data.id, data);
      addToast('success', 'Customer updated', `Successfully updated profile for ${data.firstName}`);
    } else {
      customerService.create(data);
      addToast('success', 'Customer created', `Successfully added new customer profile.`);
    }
    formModal.close();
    setRefreshTrigger(prev => prev + 1);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm.data) {
      customerService.delete(deleteConfirm.data.id);
      addToast('info', 'Customer deleted', `Customer profile ${deleteConfirm.data.customerCode} was removed.`);
      deleteConfirm.close();
      setRefreshTrigger(prev => prev + 1);
    }
  };

  const handleExportCSV = () => {
    const all = customerService.getAll();
    exportToCSV(all, 'customers-export.csv', ['customerCode', 'firstName', 'lastName', 'email', 'phone', 'status', 'loyaltyTier', 'totalSpend', 'loyaltyPoints']);
    addToast('success', 'Export Complete', 'Exported customer data to CSV file');
  };

  const columns = [
    {
      key: 'customerCode',
      header: 'Customer',
      sortable: true,
      cell: (row: Customer) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
            {row.firstName[0]}
            {row.lastName[0]}
          </div>
          <div>
            <span
              onClick={() => detailModal.open(row)}
              className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 cursor-pointer block"
            >
              {row.firstName} {row.lastName}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">{row.customerCode}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status & Tier',
      cell: (row: Customer) => (
        <div className="flex flex-col gap-1 items-start">
          <Badge variant={row.status === 'active' || row.status === 'vip' ? 'success' : row.status === 'at_risk' ? 'warning' : 'default'} size="sm">
            {row.status.toUpperCase()}
          </Badge>
          <Badge variant={row.loyaltyTier.toLowerCase() as any} size="sm">
            {row.loyaltyTier} Tier
          </Badge>
        </div>
      ),
    },
    {
      key: 'totalSpend',
      header: 'Total Spend',
      sortable: true,
      align: 'right' as const,
      cell: (row: Customer) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{formatCurrency(row.totalSpend)}</span>
          <span className="text-[11px] text-slate-400">{row.totalPurchases} orders</span>
        </div>
      ),
    },
    {
      key: 'loyaltyPoints',
      header: 'Points',
      sortable: true,
      align: 'right' as const,
      cell: (row: Customer) => (
        <span className="font-bold text-indigo-600 dark:text-indigo-400">{formatNumber(row.loyaltyPoints)} pts</span>
      ),
    },
    {
      key: 'churnRiskScore',
      header: 'Risk Score',
      sortable: true,
      align: 'center' as const,
      cell: (row: Customer) => (
        <Badge
          variant={row.churnRiskScore >= 70 ? 'danger' : row.churnRiskScore >= 40 ? 'warning' : 'success'}
          size="sm"
        >
          {row.churnRiskScore}/100
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right' as const,
      cell: (row: Customer) => (
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => detailModal.open(row)} title="View Details">
            <Eye className="w-4 h-4 text-slate-500" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => formModal.open(row)} title="Edit Customer">
            <Edit className="w-4 h-4 text-indigo-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => deleteConfirm.open(row)} title="Delete Customer">
            <Trash2 className="w-4 h-4 text-rose-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Management"
        subtitle="Manage customer profiles, loyalty balances, tags, and segmentation status."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />} onClick={handleExportCSV}>
              Export CSV
            </Button>
            <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => formModal.open()}>
              Add Customer
            </Button>
          </div>
        }
      />

      {/* Filter and Search Bar */}
      <Card className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, code..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-lg pl-9 pr-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Select
              value={filters.status}
              onChange={e => setFilters({ ...filters, status: e.target.value as any })}
              options={[
                { label: 'All Statuses', value: 'all' },
                { label: 'Active', value: 'active' },
                { label: 'New', value: 'new' },
                { label: 'VIP', value: 'vip' },
                { label: 'At Risk', value: 'at_risk' },
                { label: 'Inactive', value: 'inactive' },
              ]}
            />
            <Select
              value={filters.loyaltyTier}
              onChange={e => setFilters({ ...filters, loyaltyTier: e.target.value as any })}
              options={[
                { label: 'All Tiers', value: 'all' },
                { label: 'Bronze', value: 'Bronze' },
                { label: 'Silver', value: 'Silver' },
                { label: 'Gold', value: 'Gold' },
                { label: 'Platinum', value: 'Platinum' },
                { label: 'Diamond', value: 'Diamond' },
              ]}
            />
            <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content: Table or Grid */}
      {viewMode === 'table' ? (
        <Table
          columns={columns}
          data={queryResult.paginatedItems}
          keyExtractor={row => row.id}
          sortField={sortOption.field}
          sortOrder={sortOption.order}
          onSort={field =>
            setSortOption({
              field: field as any,
              order: sortOption.field === field && sortOption.order === 'asc' ? 'desc' : 'asc',
            })
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {queryResult.paginatedItems.map(row => (
            <Card key={row.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
                    {row.firstName[0]}
                    {row.lastName[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                      {row.firstName} {row.lastName}
                    </h4>
                    <span className="text-xs text-slate-400 font-mono">{row.customerCode}</span>
                  </div>
                </div>
                <Badge variant={row.loyaltyTier.toLowerCase() as any} size="sm">
                  {row.loyaltyTier}
                </Badge>
              </div>

              <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{row.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{row.phone}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">TOTAL SPEND</span>
                  <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalSpend)}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block text-[10px]">POINTS</span>
                  <span className="font-bold text-indigo-600">{formatNumber(row.loyaltyPoints)} pts</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="w-full" onClick={() => detailModal.open(row)}>
                  View Profile
                </Button>
                <Button variant="secondary" size="sm" onClick={() => formModal.open(row)}>
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      <Pagination
        currentPage={queryResult.currentPage}
        totalPages={queryResult.totalPages}
        totalItems={queryResult.totalItems}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />

      {/* Form Modal */}
      <CustomerFormModal
        isOpen={formModal.isOpen}
        onClose={formModal.close}
        onSubmit={handleCreateOrUpdate}
        initialData={formModal.data}
      />

      {/* Detail Drawer Modal */}
      <CustomerDetailModal
        isOpen={detailModal.isOpen}
        onClose={detailModal.close}
        customer={detailModal.data}
        onEdit={cust => {
          detailModal.close();
          formModal.open(cust);
        }}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={deleteConfirm.close}
        onConfirm={handleDeleteConfirm}
        title="Delete Customer Profile"
        message={`Are you sure you want to permanently remove customer profile ${deleteConfirm.data?.firstName} ${deleteConfirm.data?.lastName}?`}
      />
    </div>
  );
};
