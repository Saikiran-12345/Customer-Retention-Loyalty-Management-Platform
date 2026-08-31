import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Input, Badge } from '../../common';
import { couponService } from '../../../services/couponService';
import { formatDate } from '../../../utils/formatters';
import { Search, CheckCircle2, XCircle, Tag, Ticket } from 'lucide-react';

export const RewardCouponValidatorView: React.FC = () => {
  const [searchCode, setSearchCode] = useState('');
  const [validationResult, setValidationResult] = useState<any>(null);

  const coupons = useMemo(() => couponService.getAll(), []);

  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;
    const res = couponService.getValidCoupon(searchCode);
    setValidationResult(res);
  };

  const columns = [
    {
      key: 'code',
      header: 'Coupon Code',
      sortable: true,
      cell: (row: any) => <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.code}</span>,
    },
    {
      key: 'discountValue',
      header: 'Value',
      cell: (row: any) => (
        <span className="font-bold text-slate-900 dark:text-white">
          {row.discountType === 'fixed' ? `$${row.discountValue}` : `${row.discountValue}%`}
        </span>
      ),
    },
    {
      key: 'isUsed',
      header: 'Status',
      cell: (row: any) => (
        <Badge variant={row.isUsed ? 'default' : 'success'} size="sm">
          {row.isUsed ? 'USED' : 'ACTIVE'}
        </Badge>
      ),
    },
    {
      key: 'expiresAt',
      header: 'Expires At',
      align: 'right' as const,
      cell: (row: any) => <span className="text-xs text-slate-400">{formatDate(row.expiresAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Coupon Code Validator & Audit Inspector"
        subtitle="Validate customer discount coupon vouchers in real-time during checkout."
      />

      <Card title="Instant Coupon Code Search & Verification">
        <form onSubmit={handleValidate} className="flex gap-2 max-w-lg">
          <Input
            placeholder="Enter coupon voucher code (e.g. SAVE25-SR892)..."
            value={searchCode}
            onChange={e => setSearchCode(e.target.value)}
          />
          <Button type="submit" variant="primary" leftIcon={<Search className="w-4 h-4" />}>
            Verify Code
          </Button>
        </form>

        {validationResult && (
          <div className="mt-4 p-4 rounded-xl border text-xs">
            {validationResult.isValid ? (
              <div className="flex items-center gap-3 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">Coupon Code is Valid!</span>
                  <p>
                    Discount: {validationResult.coupon.discountType === 'fixed' ? `$${validationResult.coupon.discountValue}` : `${validationResult.coupon.discountValue}%`} off order.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 p-3 rounded-lg border border-rose-200">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">Invalid Coupon Code</span>
                  <p>{validationResult.error}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      <Card title="Active Issued Coupon Vouchers Audit Table">
        <Table columns={columns} data={coupons} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
