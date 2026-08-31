import React, { useState, useMemo } from 'react';
import { Customer, CustomerNote } from '../../../types';
import { Modal, Badge, Button, Tabs, ProgressBar, StatCard } from '../../common';
import { formatDate, formatCurrency, formatNumber, formatRelativeTime } from '../../../utils/formatters';
import { purchaseService } from '../../../services/purchaseService';
import { loyaltyService } from '../../../services/loyaltyService';
import { feedbackService } from '../../../services/feedbackService';
import { followupService } from '../../../services/followupService';
import { evaluateCustomerRetentionProfile } from '../../../utils/retentionEngine';
import { calculateEngagementBreakdown } from '../../../utils/engagementEngine';
import {
  User,
  ShoppingBag,
  Award,
  MessageSquare,
  Calendar,
  FileText,
  Activity,
  Plus,
  Mail,
  Phone,
  MapPin,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

interface CustomerDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onEdit: (customer: Customer) => void;
}

export const CustomerDetailModal: React.FC<CustomerDetailModalProps> = ({
  isOpen,
  onClose,
  customer,
  onEdit,
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [notes, setNotes] = useState<CustomerNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');

  const customerPurchases = useMemo(() => {
    return customer ? purchaseService.getByCustomerId(customer.id) : [];
  }, [customer]);

  const customerPoints = useMemo(() => {
    return customer ? loyaltyService.getPointsByCustomer(customer.id) : [];
  }, [customer]);

  const customerFeedbacks = useMemo(() => {
    return customer ? feedbackService.getByCustomerId(customer.id) : [];
  }, [customer]);

  const customerFollowups = useMemo(() => {
    return customer ? followupService.getByCustomerId(customer.id) : [];
  }, [customer]);

  const retentionProfile = useMemo(() => {
    return customer ? evaluateCustomerRetentionProfile(customer) : null;
  }, [customer]);

  const engagementBreakdown = useMemo(() => {
    return customer ? calculateEngagementBreakdown(customer) : null;
  }, [customer]);

  if (!customer) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
    { id: 'purchases', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" />, badge: customerPurchases.length },
    { id: 'loyalty', label: 'Loyalty Points', icon: <Award className="w-4 h-4" />, badge: customer.loyaltyPoints },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare className="w-4 h-4" />, badge: customerFeedbacks.length },
    { id: 'followups', label: 'Follow-ups', icon: <Calendar className="w-4 h-4" />, badge: customerFollowups.length },
    { id: 'notes', label: 'Notes', icon: <FileText className="w-4 h-4" />, badge: notes.length + customer.notesCount },
  ];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const note: CustomerNote = {
      id: `note-${Date.now()}`,
      customerId: customer.id,
      authorName: 'Sarah Jenkins',
      content: newNoteText.trim(),
      createdAt: new Date().toISOString(),
    };

    setNotes([note, ...notes]);
    setNewNoteText('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="4xl"
      title={
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold text-base flex items-center justify-center shadow-md">
            {customer.firstName[0]}
            {customer.lastName[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {customer.firstName} {customer.lastName}
              </h2>
              <Badge variant={customer.loyaltyTier.toLowerCase() as any}>{customer.loyaltyTier}</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {customer.customerCode} • Registered {formatDate(customer.registrationDate)}
            </p>
          </div>
        </div>
      }
      footer={
        <div className="flex justify-between items-center w-full">
          <Badge variant={customer.status === 'active' || customer.status === 'vip' ? 'success' : 'warning'}>
            Status: {customer.status.toUpperCase()}
          </Badge>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button variant="primary" onClick={() => onEdit(customer)}>
              Edit Profile
            </Button>
          </div>
        </div>
      }
    >
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} className="mb-4" />

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard title="Total Spend" value={formatCurrency(customer.totalSpend)} />
            <StatCard title="Total Orders" value={customer.totalPurchases} />
            <StatCard title="Points Balance" value={formatNumber(customer.loyaltyPoints)} />
            <StatCard title="Average Order" value={formatCurrency(customer.averageOrderValue)} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk & Engagement Panel */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Retention & Engagement Risk</h4>

              <div>
                <ProgressBar
                  label="Churn Risk Level"
                  sublabel={`${retentionProfile?.churnRiskLevel.toUpperCase()}`}
                  value={customer.churnRiskScore}
                  variant={customer.churnRiskScore > 60 ? 'danger' : customer.churnRiskScore > 30 ? 'warning' : 'success'}
                />
              </div>

              <div>
                <ProgressBar
                  label="Engagement Index"
                  sublabel={engagementBreakdown?.tierLabel}
                  value={customer.engagementScore}
                  variant="primary"
                />
              </div>

              {retentionProfile?.suggestedAction && (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Recommended Retention Action:</span>
                    <p className="mt-0.5">{retentionProfile.suggestedAction}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Contact & Preferences Panel */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <h4 className="font-bold text-slate-500 uppercase tracking-wider">Contact & Preferences</h4>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  {customer.address.street}, {customer.address.city}, {customer.address.state} {customer.address.postalCode}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1">
                {customer.tags.map(tag => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PURCHASES */}
      {activeTab === 'purchases' && (
        <div className="space-y-3">
          {customerPurchases.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No orders recorded for this customer.</p>
          ) : (
            customerPurchases.map(order => (
              <div
                key={order.id}
                className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <span>{order.orderNumber}</span>
                    <Badge variant="success" size="sm">
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-slate-500 mt-1">
                    {formatDate(order.orderDate)} • {order.items.length} item(s) • {order.paymentMethod}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {formatCurrency(order.totalAmount)}
                  </span>
                  <p className="text-emerald-600 font-medium">+{order.pointsEarned} pts</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: LOYALTY */}
      {activeTab === 'loyalty' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white flex justify-between items-center">
            <div>
              <span className="text-xs text-indigo-300 font-semibold uppercase">Current Balance</span>
              <h3 className="text-3xl font-extrabold">{formatNumber(customer.loyaltyPoints)} Points</h3>
              <p className="text-xs text-slate-300 mt-1">Tier: {customer.loyaltyTier} (Earn Rate: 1.5x)</p>
            </div>
            <Award className="w-12 h-12 text-yellow-400 opacity-80" />
          </div>

          <h4 className="text-xs font-bold text-slate-500 uppercase">Points Audit History</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {customerPoints.map(pt => (
              <div
                key={pt.id}
                className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">{pt.description}</span>
                  <p className="text-slate-400">{formatRelativeTime(pt.createdAt)}</p>
                </div>
                <span className={`font-bold ${pt.points > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {pt.points > 0 ? `+${pt.points}` : pt.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: FEEDBACK */}
      {activeTab === 'feedback' && (
        <div className="space-y-3">
          {customerFeedbacks.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No feedback submitted yet.</p>
          ) : (
            customerFeedbacks.map(fb => (
              <div key={fb.id} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">CSAT Rating: {fb.rating} / 5</span>
                  <Badge variant={fb.sentiment === 'positive' ? 'success' : fb.sentiment === 'negative' ? 'danger' : 'default'}>
                    {fb.sentiment}
                  </Badge>
                </div>
                <p className="text-slate-700 dark:text-slate-300 italic">"{fb.comments}"</p>
                <p className="text-[10px] text-slate-400">{formatDate(fb.createdAt)}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: FOLLOWUPS */}
      {activeTab === 'followups' && (
        <div className="space-y-3">
          {customerFollowups.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No follow-up reminders scheduled.</p>
          ) : (
            customerFollowups.map(flw => (
              <div key={flw.id} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs flex justify-between">
                <div>
                  <h5 className="font-bold text-slate-900 dark:text-white">{flw.title}</h5>
                  <p className="text-slate-500">{flw.description}</p>
                </div>
                <Badge variant={flw.status === 'completed' ? 'success' : 'warning'}>{flw.status}</Badge>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 6: NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-4">
          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              placeholder="Add internal customer note..."
              value={newNoteText}
              onChange={e => setNewNoteText(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
            />
            <Button type="submit" variant="primary" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Note
            </Button>
          </form>

          <div className="space-y-2">
            {notes.map(note => (
              <div key={note.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex justify-between text-slate-400 mb-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{note.authorName}</span>
                  <span>{formatRelativeTime(note.createdAt)}</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200">{note.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
};
