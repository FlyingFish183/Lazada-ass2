// customer-experience/domain/gateways/ProductGateway.js
export default class ProductGateway {
  async getProductsByIds(_productIds) {
    throw new Error('Not implemented');
  }

  async getProductById(_productId) {
    throw new Error('Not implemented');
  }
  async updateProductQuantity(_productId, _quantity) {
    throw new Error('Not implemented');
  }
}
