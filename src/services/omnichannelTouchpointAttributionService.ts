/**
 * Omnichannel Interaction Touchpoint Multi-Model Revenue Attribution Service
 */

import { storageService } from './storageService';

export interface TouchpointAttributionItem {
  id: string;
  interactionChannel: 'Email Direct Drip' | 'SMS Flash Text' | 'Mobile Push Alert' | 'In-App Carousel' | 'Support Phone Line';
  firstTouchAttributedRevenueUsd: number;
  lastTouchAttributedRevenueUsd: number;
  uShapedAttributedRevenueUsd: number;
  linearAttributedRevenueUsd: number;
  totalConversionsCount: number;
}

const STORAGE_KEY = 'crm_omnichannel_touchpoint_attributions';

export const INITIAL_TOUCHPOINT_ATTRIBUTIONS: TouchpointAttributionItem[] = [
  {
    id: 'tch-attr-1',
    interactionChannel: 'Email Direct Drip',
    firstTouchAttributedRevenueUsd: 124000.0,
    lastTouchAttributedRevenueUsd: 95000.0,
    uShapedAttributedRevenueUsd: 112000.0,
    linearAttributedRevenueUsd: 108000.0,
    totalConversionsCount: 850,
  },
  {
    id: 'tch-attr-2',
    interactionChannel: 'SMS Flash Text',
    firstTouchAttributedRevenueUsd: 45000.0,
    lastTouchAttributedRevenueUsd: 82000.0,
    uShapedAttributedRevenueUsd: 68000.0,
    linearAttributedRevenueUsd: 62000.0,
    totalConversionsCount: 520,
  },
  {
    id: 'tch-attr-3',
    interactionChannel: 'Mobile Push Alert',
    firstTouchAttributedRevenueUsd: 68000.0,
    lastTouchAttributedRevenueUsd: 74000.0,
    uShapedAttributedRevenueUsd: 71000.0,
    linearAttributedRevenueUsd: 70000.0,
    totalConversionsCount: 610,
  },
];

export class OmnichannelTouchpointAttributionService {
  getAll(): TouchpointAttributionItem[] {
    return storageService.getItem<TouchpointAttributionItem[]>(STORAGE_KEY, INITIAL_TOUCHPOINT_ATTRIBUTIONS);
  }
}

export const omnichannelTouchpointAttributionService = new OmnichannelTouchpointAttributionService();
