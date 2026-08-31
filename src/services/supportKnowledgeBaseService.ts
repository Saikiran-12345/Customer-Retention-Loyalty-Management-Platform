/**
 * Support Ticket Knowledge Base & FAQ Article Registry Service
 */

import { storageService } from './storageService';

export interface KbArticleItem {
  id: string;
  articleTitle: string;
  category: 'loyalty_points' | 'tier_benefits' | 'orders_shipping' | 'refunds_returns';
  viewCount: number;
  helpfulVotesCount: number;
  isPublished: boolean;
  lastUpdated: string;
}

const STORAGE_KEY = 'crm_kb_articles';

export const INITIAL_KB_ARTICLES: KbArticleItem[] = [
  {
    id: 'kb-101',
    articleTitle: 'How do loyalty points multipliers work during promotion weekends?',
    category: 'loyalty_points',
    viewCount: 1420,
    helpfulVotesCount: 380,
    isPublished: true,
    lastUpdated: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'kb-102',
    articleTitle: 'What happens to my points balance when I upgrade from Gold to Platinum tier?',
    category: 'tier_benefits',
    viewCount: 980,
    helpfulVotesCount: 245,
    isPublished: true,
    lastUpdated: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class SupportKnowledgeBaseService {
  getAll(): KbArticleItem[] {
    return storageService.getItem<KbArticleItem[]>(STORAGE_KEY, INITIAL_KB_ARTICLES);
  }

  createArticle(article: Omit<KbArticleItem, 'id' | 'viewCount' | 'helpfulVotesCount' | 'lastUpdated'>): KbArticleItem {
    const list = this.getAll();
    const item: KbArticleItem = {
      ...article,
      id: `kb-${Date.now()}`,
      viewCount: 0,
      helpfulVotesCount: 0,
      lastUpdated: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const supportKnowledgeBaseService = new SupportKnowledgeBaseService();
