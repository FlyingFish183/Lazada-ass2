// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/application/productSellerService.js
import ProductRepository from '../infrastructure/reposistories/productRepository.js';
import ProductDomainService from '../domain/service/productDomainService.js';
import MongoSellerGateway from '../infrastructure/gateways/mongoSellerGateway.js';

export default class ProductSellerService {
  constructor() {
    const productRepository = new ProductRepository();
    const sellerGateway = new MongoSellerGateway();
    this.domain = new ProductDomainService({ productRepository, sellerGateway });
  }

  async addProduct(sellerId, payload) {
    return await this.domain.addProductForSeller(sellerId, payload);
  }

  async listProducts(sellerId) {
    return await this.domain.listProductsForSeller(sellerId);
  }

  async updateProduct(sellerId, id, payload) {
    return await this.domain.updateProductForSeller(sellerId, id, payload);
  }

  async deleteProduct(sellerId, id) {
    return await this.domain.deleteProductForSeller(sellerId, id);
  }
}

