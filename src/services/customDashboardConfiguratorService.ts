/**
 * Custom Metric Dashboard Widget Configurator Service
 */

import { storageService } from './storageService';

export interface DashboardWidgetConfig {
  id: string;
  widgetTitle: string;
  metricType: 'total_revenue' | 'active_members' | 'points_liability' | 'csat_score' | 'churn_rate';
  chartType: 'area' | 'bar' | 'pie' | 'metric_card';
  gridColumnWidth: 'full' | 'half' | 'third';
  isVisible: boolean;
  orderPosition: number;
}

const STORAGE_KEY = 'crm_dashboard_widgets';

export const INITIAL_WIDGET_CONFIGS: DashboardWidgetConfig[] = [
  {
    id: 'wdg-1',
    widgetTitle: 'Monthly Retention & Cumulative LTV Cohort Curve',
    metricType: 'total_revenue',
    chartType: 'area',
    gridColumnWidth: 'full',
    isVisible: true,
    orderPosition: 1,
  },
  {
    id: 'wdg-2',
    widgetTitle: 'Loyalty Points Issued vs Redeemed Liability',
    metricType: 'points_liability',
    chartType: 'bar',
    gridColumnWidth: 'half',
    isVisible: true,
    orderPosition: 2,
  },
  {
    id: 'wdg-3',
    widgetTitle: 'CSAT Customer Satisfaction Sentiment Radar',
    metricType: 'csat_score',
    chartType: 'pie',
    gridColumnWidth: 'half',
    isVisible: true,
    orderPosition: 3,
  },
];

export class CustomDashboardConfiguratorService {
  getAll(): DashboardWidgetConfig[] {
    return storageService.getItem<DashboardWidgetConfig[]>(STORAGE_KEY, INITIAL_WIDGET_CONFIGS);
  }

  toggleVisibility(id: string): DashboardWidgetConfig | null {
    const list = this.getAll();
    const item = list.find(w => w.id === id);
    if (!item) return null;

    item.isVisible = !item.isVisible;
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customDashboardConfiguratorService = new CustomDashboardConfiguratorService();
