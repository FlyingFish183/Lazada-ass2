// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID:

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
