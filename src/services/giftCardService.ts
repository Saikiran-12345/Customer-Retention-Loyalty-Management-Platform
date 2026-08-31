/**
 * Store Credit & Digital Gift Card Voucher Management Service
 */

import { storageService } from './storageService';

export interface GiftCardVoucher {
  id: string;
  code: string;
  initialBalance: number;
  remainingBalance: number;
  issuedToCustomerId?: string;
  issuedToCustomerName?: string;
  issuedByAgent: string;
  isActive: boolean;
  expiresAt: string;
  createdAt: string;
}

const STORAGE_KEY = 'crm_gift_cards';

export const INITIAL_GIFT_CARDS: GiftCardVoucher[] = [
  {
    id: 'gc-1',
    code: 'GC-VIP50-9921',
    initialBalance: 50,
    remainingBalance: 50,
    issuedToCustomerId: 'cust-101',
    issuedToCustomerName: 'Alex Morgan',
    issuedByAgent: 'Sarah Jenkins',
    isActive: true,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'gc-2',
    code: 'GC-APOLOGY25-3312',
    initialBalance: 25,
    remainingBalance: 10,
    issuedToCustomerId: 'cust-102',
    issuedToCustomerName: 'Samantha Reed',
    issuedByAgent: 'Sarah Jenkins',
    isActive: true,
    expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class GiftCardService {
  getAll(): GiftCardVoucher[] {
    return storageService.getItem<GiftCardVoucher[]>(STORAGE_KEY, INITIAL_GIFT_CARDS);
  }

  issueGiftCard(
    initialBalance: number,
    customerId?: string,
    customerName?: string,
    agentName: string = 'Sarah Jenkins'
  ): GiftCardVoucher {
    const cards = this.getAll();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const code = `GC-${initialBalance}-${rand}`;

    const card: GiftCardVoucher = {
      id: `gc-${Date.now()}`,
      code,
      initialBalance,
      remainingBalance: initialBalance,
      issuedToCustomerId: customerId,
      issuedToCustomerName: customerName,
      issuedByAgent: agentName,
      isActive: true,
      expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    cards.unshift(card);
    storageService.setItem(STORAGE_KEY, cards);
    return card;
  }

  getValidCard(code: string): { isValid: boolean; card?: GiftCardVoucher; error?: string } {
    const cards = this.getAll();
    const card = cards.find(c => c.code.toUpperCase() === code.trim().toUpperCase());

    if (!card) {
      return { isValid: false, error: 'Gift card code not found' };
    }

    if (!card.isActive) {
      return { isValid: false, error: 'Gift card has been deactivated' };
    }

    if (card.remainingBalance <= 0) {
      return { isValid: false, error: 'Gift card has zero remaining balance' };
    }

    if (new Date(card.expiresAt).getTime() < new Date().getTime()) {
      return { isValid: false, error: 'Gift card has expired' };
    }

    return { isValid: true, card };
  }
}

export const giftCardService = new GiftCardService();
