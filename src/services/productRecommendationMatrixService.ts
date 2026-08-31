/**
 * Product Recommendation Matrix Service
 */

import { calculateProductCrossSellAffinity, ProductCrossSellRecommendation } from '../utils/productCrossSellEngine';
import { productCatalogService } from './productCatalogService';

export class ProductRecommendationMatrixService {
  getCrossSellMatrix(): ProductCrossSellRecommendation[] {
    const products = productCatalogService.getAll();
    return calculateProductCrossSellAffinity(products);
  }
}

export const productRecommendationMatrixService = new ProductRecommendationMatrixService();
