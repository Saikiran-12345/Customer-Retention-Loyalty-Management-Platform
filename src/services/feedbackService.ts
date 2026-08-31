/**
 * Feedback & CSAT/NPS Management Service
 */

import { storageService } from './storageService';
import { CustomerFeedback, FeedbackFilterState, FeedbackSummaryStats, FeedbackCategory, FeedbackStatus, SentimentType } from '../types';
import { INITIAL_FEEDBACKS } from '../constants/initialData';
import { calculateNPS } from '../utils/npsCalculator';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';
import { customerService } from './customerService';

const STORAGE_KEY = 'crm_feedbacks';

export class FeedbackService {
  getAll(): CustomerFeedback[] {
    return storageService.getItem<CustomerFeedback[]>(STORAGE_KEY, INITIAL_FEEDBACKS);
  }

  getById(id: string): CustomerFeedback | null {
    const list = this.getAll();
    return list.find(f => f.id === id) || null;
  }

  getByCustomerId(customerId: string): CustomerFeedback[] {
    return this.getAll().filter(f => f.customerId === customerId);
  }

  create(data: Omit<CustomerFeedback, 'id' | 'createdAt' | 'status'>): CustomerFeedback {
    const list = this.getAll();
    const customer = customerService.getById(data.customerId);
    const now = new Date().toISOString();

    let sentiment: SentimentType = 'neutral';
    if (data.rating >= 4) sentiment = 'positive';
    else if (data.rating <= 2) sentiment = 'negative';

    const feedback: CustomerFeedback = {
      ...data,
      id: `fb-${Date.now()}`,
      sentiment,
      status: 'new',
      createdAt: now,
    };

    list.unshift(feedback);
    storageService.setItem(STORAGE_KEY, list);

    // Update customer satisfaction rating
    if (customer) {
      customerService.update(customer.id, {
        satisfactionRating: data.rating,
      });
    }

    return feedback;
  }

  update(id: string, updates: Partial<CustomerFeedback>): CustomerFeedback | null {
    const list = this.getAll();
    const index = list.findIndex(f => f.id === id);
    if (index === -1) return null;

    const existing = list[index];
    const updated: CustomerFeedback = { ...existing, ...updates };

    if (updates.status === 'resolved' && !existing.resolvedAt) {
      updated.resolvedAt = new Date().toISOString();
    }

    list[index] = updated;
    storageService.setItem(STORAGE_KEY, list);
    return updated;
  }

  delete(id: string): boolean {
    const list = this.getAll();
    const filtered = list.filter(f => f.id !== id);
    if (filtered.length === list.length) return false;
    storageService.setItem(STORAGE_KEY, filtered);
    return true;
  }

  query(
    filters: FeedbackFilterState,
    sortField: keyof CustomerFeedback = 'createdAt',
    sortOrder: 'asc' | 'desc' = 'desc',
    page: number = 1,
    pageSize: number = 10
  ) {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, [
        'customerName',
        'customerEmail',
        'comments',
        'category',
      ]);
    }

    if (filters.rating && filters.rating !== 'all') {
      result = result.filter(f => f.rating === filters.rating);
    }

    if (filters.category && filters.category !== 'all') {
      result = result.filter(f => f.category === filters.category);
    }

    if (filters.sentiment && filters.sentiment !== 'all') {
      result = result.filter(f => f.sentiment === filters.sentiment);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(f => f.status === filters.status);
    }

    result = sortItems(result, sortField, sortOrder);
    return paginateItems(result, page, pageSize);
  }

  getSummaryStats(): FeedbackSummaryStats {
    const list = this.getAll();
    const totalCount = list.length;

    if (totalCount === 0) {
      return {
        totalFeedbackCount: 0,
        averageRating: 0,
        nps: { promotersCount: 0, passivesCount: 0, detractorsCount: 0, npsScore: 0 },
        statusDistribution: { new: 0, under_review: 0, resolved: 0, dismissed: 0 },
        categoryDistribution: { product_quality: 0, customer_service: 0, loyalty_program: 0, pricing: 0, delivery: 0, website_ux: 0, general: 0 },
        sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
      };
    }

    const ratingSum = list.reduce((sum, f) => sum + f.rating, 0);
    const nps = calculateNPS(list);

    const statusDistribution: Record<FeedbackStatus, number> = { new: 0, under_review: 0, resolved: 0, dismissed: 0 };
    const categoryDistribution: Record<FeedbackCategory, number> = { product_quality: 0, customer_service: 0, loyalty_program: 0, pricing: 0, delivery: 0, website_ux: 0, general: 0 };
    const sentimentDistribution: Record<SentimentType, number> = { positive: 0, neutral: 0, negative: 0 };

    list.forEach(f => {
      if (statusDistribution[f.status] !== undefined) statusDistribution[f.status]++;
      if (categoryDistribution[f.category] !== undefined) categoryDistribution[f.category]++;
      if (sentimentDistribution[f.sentiment] !== undefined) sentimentDistribution[f.sentiment]++;
    });

    return {
      totalFeedbackCount: totalCount,
      averageRating: Math.round((ratingSum / totalCount) * 10) / 10,
      nps,
      statusDistribution,
      categoryDistribution,
      sentimentDistribution,
    };
  }
}

export const feedbackService = new FeedbackService();
