// catalog/application/productCustomerService.js
import CatalogProductReadRepository from '../infrastructure/reposistories/catalogProductReadRepository.js';

export default class ProductCustomerService {
  constructor() {
    this.repo = new CatalogProductReadRepository();
  }

  async getLandingProducts(limit = 20) {
    return this.repo.getRandomActiveProducts(limit);
  }

  async search(params = {}) {
    return this.repo.searchProducts(params);
  }
}
