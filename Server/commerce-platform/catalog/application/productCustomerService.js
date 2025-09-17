// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID:

// catalog/application/productCustomerService.js
import CatalogProductReadRepository from '../infrastructure/reposistories/catalogProductReadRepository.js';
import { SellerRepository } from '../../identity-access/infrastructure/reposistories/sellerReposistory.js';

export default class ProductCustomerService {
  constructor() {
    this.repo = new CatalogProductReadRepository();
    this.sellerRepo = new SellerRepository();
  }

  async getLandingProducts(limit = 20) {
    return this.repo.getRandomActiveProducts(limit);
  }

  async search(params = {}) {
    return this.repo.searchProducts(params);
  }

  async getProductById(productId) {
    return this.repo.getProductById(productId);
  }

  async getSellerById(sellerId) {
    return this.sellerRepo.findById(sellerId);
  }

  async calculateSellerRating(sellerId) {
    try {
      // Get all active products for this seller
      const products = await this.repo.getProductsBySellerId(sellerId);
      
      if (!products || products.length === 0) {
        return 4.8; // Default rating when no products
      }

      // Calculate average rating from all products
      const totalRating = products.reduce((sum, product) => sum + (product.rating || 5), 0);
      const averageRating = totalRating / products.length;
      
      return Math.round(averageRating * 10) / 10; // Round to 1 decimal place
    } catch (error) {
      console.error('Error calculating seller rating:', error);
      return 4.8; // Fallback to default rating
    }
  }

  async getProductsBySellerId(sellerId, filters = {}) {
    return this.repo.getProductsBySellerId(sellerId, filters);
  }
}
