// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customer-experience/application/ShoppingCardService.js
import CartDomainService from '../domain/service/CartDomainService.js';
import MongoCustomerGateway from '../infrastructure/gateways/mongoCustomerGateway.js';
import MongoProductGateway from '../infrastructure/gateways/mongoProductGateway.js';

export default class ShoppingCardService {
  constructor() {
    const customerGateway = new MongoCustomerGateway();
    const productGateway = new MongoProductGateway();
    this.domain = new CartDomainService({ customerGateway, productGateway });
  }

  async getCart(userId) {
    return this.domain.getCartForCustomer(userId);
  }

 // In ShoppingCardService.js - update the add method:
async add(userId, productId, itemDetails = {}) {
  return this.domain.addItem(userId, productId, itemDetails);
}

  async update(userId, productId, itemDetails) {
    return this.domain.updateItem(userId, productId, itemDetails);
  }

  async remove(userId, productId) {
    return this.domain.removeItem(userId, productId);
  }
}