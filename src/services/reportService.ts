/**
 * Custom Report Generator Service
 */

import { ReportConfig, ReportType } from '../types';
import { customerService } from './customerService';
import { purchaseService } from './purchaseService';
import { loyaltyService } from './loyaltyService';
import { retentionService } from './retentionService';
import { feedbackService } from './feedbackService';
import { campaignService } from './campaignService';

export class ReportService {
  /**
   * Run custom report dataset query based on report config parameters
   */
  generateReportData(config: ReportConfig): {
    title: string;
    generatedAt: string;
    columns: Array<{ key: string; label: string }>;
    rows: Array<Record<string, any>>;
    summaryMetrics: Record<string, number | string>;
  } {
    const generatedAt = new Date().toLocaleString();

    switch (config.type) {
      case 'customer_summary': {
        const customers = customerService.getAll();
        const rows = customers.map(c => ({
          customerCode: c.customerCode,
          name: `${c.firstName} ${c.lastName}`,
          email: c.email,
          status: c.status.toUpperCase(),
          tier: c.loyaltyTier,
          totalSpend: c.totalSpend,
          totalPurchases: c.totalPurchases,
          points: c.loyaltyPoints,
          churnRisk: `${c.churnRiskScore}/100`,
        }));

        return {
          title: 'Customer Directory & LTV Report',
          generatedAt,
          columns: [
            { key: 'customerCode', label: 'Code' },
            { key: 'name', label: 'Customer Name' },
            { key: 'email', label: 'Email' },
            { key: 'status', label: 'Status' },
            { key: 'tier', label: 'Loyalty Tier' },
            { key: 'totalSpend', label: 'Total Spend' },
            { key: 'totalPurchases', label: 'Orders' },
            { key: 'points', label: 'Loyalty Points' },
            { key: 'churnRisk', label: 'Churn Risk' },
          ],
          rows,
          summaryMetrics: {
            'Total Customers': customers.length,
            'Total Spend': customers.reduce((s, c) => s + c.totalSpend, 0),
            'Avg Points Balance': Math.round(customers.reduce((s, c) => s + c.loyaltyPoints, 0) / (customers.length || 1)),
          },
        };
      }

      case 'purchase_analytics': {
        const purchases = purchaseService.getAll();
        const rows = purchases.map(p => ({
          orderNumber: p.orderNumber,
          orderDate: new Date(p.orderDate).toLocaleDateString(),
          customerName: p.customerName,
          status: p.status.toUpperCase(),
          paymentMethod: p.paymentMethod.replace('_', ' ').toUpperCase(),
          subtotal: p.subtotal,
          totalAmount: p.totalAmount,
          pointsEarned: p.pointsEarned,
        }));

        return {
          title: 'Purchase History & Revenue Audit Report',
          generatedAt,
          columns: [
            { key: 'orderNumber', label: 'Order #' },
            { key: 'orderDate', label: 'Date' },
            { key: 'customerName', label: 'Customer' },
            { key: 'status', label: 'Status' },
            { key: 'paymentMethod', label: 'Payment Method' },
            { key: 'subtotal', label: 'Subtotal' },
            { key: 'totalAmount', label: 'Total Amount' },
            { key: 'pointsEarned', label: 'Points Issued' },
          ],
          rows,
          summaryMetrics: {
            'Total Orders': purchases.length,
            'Total Revenue': purchases.reduce((s, p) => s + p.totalAmount, 0),
            'Average Order Value': Math.round(purchases.reduce((s, p) => s + p.totalAmount, 0) / (purchases.length || 1)),
          },
        };
      }

      case 'loyalty_performance': {
        const history = loyaltyService.getPointsHistory();
        const rows = history.map(h => ({
          id: h.id,
          date: new Date(h.createdAt).toLocaleDateString(),
          customerName: h.customerName,
          type: h.type.replace('_', ' ').toUpperCase(),
          points: h.points > 0 ? `+${h.points}` : `${h.points}`,
          balanceAfter: h.balanceAfter,
          description: h.description,
        }));

        return {
          title: 'Loyalty Program Audit Report',
          generatedAt,
          columns: [
            { key: 'date', label: 'Date' },
            { key: 'customerName', label: 'Customer' },
            { key: 'type', label: 'Transaction Type' },
            { key: 'points', label: 'Points' },
            { key: 'balanceAfter', label: 'Balance After' },
            { key: 'description', label: 'Description' },
          ],
          rows,
          summaryMetrics: {
            'Total Transactions': history.length,
            'Points Issued': history.filter(h => h.points > 0).reduce((s, h) => s + h.points, 0),
            'Points Redeemed': Math.abs(history.filter(h => h.points < 0).reduce((s, h) => s + h.points, 0)),
          },
        };
      }

      case 'retention_cohort': {
        const profiles = retentionService.getAllRetentionProfiles();
        const rows = profiles.map(p => ({
          customerName: p.customerName,
          email: p.email,
          churnRiskLevel: p.churnRiskLevel.toUpperCase(),
          churnRiskScore: `${p.churnRiskScore}/100`,
          daysSinceLastPurchase: `${p.daysSinceLastPurchase} days`,
          suggestedAction: p.suggestedAction,
        }));

        return {
          title: 'Retention & Churn Risk Audit Report',
          generatedAt,
          columns: [
            { key: 'customerName', label: 'Customer Name' },
            { key: 'email', label: 'Email' },
            { key: 'churnRiskLevel', label: 'Risk Level' },
            { key: 'churnRiskScore', label: 'Risk Score' },
            { key: 'daysSinceLastPurchase', label: 'Days Since Order' },
            { key: 'suggestedAction', label: 'Recommended Action' },
          ],
          rows,
          summaryMetrics: {
            'Total Profiles Evaluated': profiles.length,
            'Critical Risk Count': profiles.filter(p => p.churnRiskLevel === 'critical').length,
            'High Risk Count': profiles.filter(p => p.churnRiskLevel === 'high').length,
          },
        };
      }

      case 'feedback_nps': {
        const feedbacks = feedbackService.getAll();
        const rows = feedbacks.map(f => ({
          customerName: f.customerName,
          category: f.category.replace('_', ' ').toUpperCase(),
          rating: `${f.rating} / 5`,
          sentiment: f.sentiment.toUpperCase(),
          status: f.status.toUpperCase(),
          comments: f.comments,
        }));

        return {
          title: 'Customer Feedback & CSAT/NPS Audit Report',
          generatedAt,
          columns: [
            { key: 'customerName', label: 'Customer Name' },
            { key: 'category', label: 'Category' },
            { key: 'rating', label: 'CSAT Rating' },
            { key: 'sentiment', label: 'Sentiment' },
            { key: 'status', label: 'Status' },
            { key: 'comments', label: 'Feedback Comments' },
          ],
          rows,
          summaryMetrics: {
            'Total Feedbacks': feedbacks.length,
            'Average Rating': (feedbacks.reduce((s, f) => s + f.rating, 0) / (feedbacks.length || 1)).toFixed(1),
          },
        };
      }

      default: {
        const campaigns = campaignService.getAll();
        const rows = campaigns.map(c => ({
          code: c.code,
          name: c.name,
          type: c.type.replace('_', ' ').toUpperCase(),
          status: c.status.toUpperCase(),
          budget: c.budget,
          conversionRate: `${c.conversionRate}%`,
          revenue: c.totalRevenueGenerated,
          roi: `${c.roi}%`,
        }));

        return {
          title: 'Campaign Performance & ROI Report',
          generatedAt,
          columns: [
            { key: 'code', label: 'Code' },
            { key: 'name', label: 'Campaign Name' },
            { key: 'type', label: 'Type' },
            { key: 'status', label: 'Status' },
            { key: 'budget', label: 'Budget' },
            { key: 'conversionRate', label: 'Conv. Rate' },
            { key: 'revenue', label: 'Revenue' },
            { key: 'roi', label: 'ROI %' },
          ],
          rows,
          summaryMetrics: {
            'Total Campaigns': campaigns.length,
            'Total Budget': campaigns.reduce((s, c) => s + c.budget, 0),
            'Total Revenue Generated': campaigns.reduce((s, c) => s + c.totalRevenueGenerated, 0),
          },
        };
      }
    }
  }
}

export const reportService = new ReportService();
