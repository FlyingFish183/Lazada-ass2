// catalog/domain/repositories/InterfaceCatalogProductRepository.js

export default class InterfaceCatalogProductRepository {
  // Return N random ACTIVE products for landing page
  async getRandomActiveProducts() {
    throw new Error('Not implemented');
  }

  // Search products with filters and sorting
  // params: { searchQuery, category, color, rating, sortBy, page, limit }
  async searchProducts() {
    throw new Error('Not implemented');
  }
}
