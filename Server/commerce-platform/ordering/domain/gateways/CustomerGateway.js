// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/domain/gateways/CustomerGateway.js
export default class CustomerGateway {
  async getCustomerCart(customerId) {
    throw new Error('Not implemented');
  }

  async clearCustomerCart(customerId) {
    throw new Error('Not implemented');
  }

  async removeItemFromCart(customerId, productId, color, size) {
    throw new Error('Not implemented');
  }

  async addOrderToCustomer(customerId, orderId) {
    throw new Error('Not implemented');
  }

  async getCustomerById(customerId) {
    throw new Error('Not implemented');
  }
}
