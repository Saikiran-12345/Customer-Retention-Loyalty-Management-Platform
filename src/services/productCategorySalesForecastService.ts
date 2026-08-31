/**
 * Product Category Sales Forecast Service
 */

import { predictCategorySalesForecast, CategorySalesForecastPoint } from '../utils/productCategorySalesForecastEngine';

export class ProductCategorySalesForecastService {
  getForecasts(): CategorySalesForecastPoint[] {
    return predictCategorySalesForecast();
  }
}

export const productCategorySalesForecastService = new ProductCategorySalesForecastService();
