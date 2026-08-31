/**
 * Local Notification Center Service - Generates proactive alerts for overdue tasks, inactive churn risks, low CSAT
 */

import { followupService } from './followupService';
import { retentionService } from './retentionService';
import { feedbackService } from './feedbackService';

export interface SystemNotification {
  id: string;
  type: 'overdue_followup' | 'critical_churn_risk' | 'low_csat_rating' | 'expiring_reward' | 'system_alert';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  linkPath?: string;
  severity: 'high' | 'medium' | 'info';
}

export class NotificationService {
  /**
   * Scans system data and evaluates real-time pending notification alerts
   */
  getNotifications(): SystemNotification[] {
    const notifications: SystemNotification[] = [];

    // 1. Check Overdue Follow-ups
    const followups = followupService.getAll();
    const overdueList = followups.filter(f => f.status === 'overdue' || f.status === 'pending');
    overdueList.forEach(f => {
      const isOverdue = new Date(f.scheduledDate).getTime() < new Date().setHours(0,0,0,0);
      if (isOverdue) {
        notifications.push({
          id: `notif-flw-${f.id}`,
          type: 'overdue_followup',
          title: `Overdue Follow-up: ${f.customerName}`,
          message: `Scheduled follow-up "${f.title}" is overdue since ${f.scheduledDate}`,
          timestamp: f.createdAt,
          isRead: false,
          linkPath: '/followups',
          severity: 'high',
        });
      }
    });

    // 2. Check Critical Churn Risk Customers
    const profiles = retentionService.getAllRetentionProfiles();
    const criticalRisks = profiles.filter(p => p.churnRiskLevel === 'critical');
    criticalRisks.forEach(p => {
      notifications.push({
        id: `notif-risk-${p.customerId}`,
        type: 'critical_churn_risk',
        title: `Critical Churn Risk Alert: ${p.customerName}`,
        message: `Customer score is ${p.churnRiskScore}/100. ${p.daysSinceLastPurchase} days since last order.`,
        timestamp: new Date().toISOString(),
        isRead: false,
        linkPath: '/retention',
        severity: 'high',
      });
    });

    // 3. Check Low CSAT Feedback
    const feedbacks = feedbackService.getAll();
    const negativeFeedbacks = feedbacks.filter(fb => fb.rating <= 2 && fb.status === 'new');
    negativeFeedbacks.forEach(fb => {
      notifications.push({
        id: `notif-fb-${fb.id}`,
        type: 'low_csat_rating',
        title: `Low CSAT Feedback from ${fb.customerName}`,
        message: `Received ${fb.rating}/5 rating in ${fb.category.replace('_', ' ')}: "${fb.comments.slice(0, 40)}..."`,
        timestamp: fb.createdAt,
        isRead: false,
        linkPath: '/feedback',
        severity: 'medium',
      });
    });

    return notifications;
  }
}

export const notificationService = new NotificationService();
