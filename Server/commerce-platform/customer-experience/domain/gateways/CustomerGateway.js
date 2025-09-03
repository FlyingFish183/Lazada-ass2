// customer-experience/domain/gateways/CustomerGateway.js
export default class CustomerGateway {
  async addItemToCart(_userId, _itemDetail) {
    throw new Error('Not implemented');
  }

  async updateItemInCart(_userId, _productId, _itemDetail) {
    throw new Error('Not implemented');
  }

  async removeItemFromCart(_userId, _productId) {
    throw new Error('Not implemented');
  }

  async getCartItems(_userId) {
    throw new Error('Not implemented');
  }
}
