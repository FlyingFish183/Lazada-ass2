// customer-experience/domain/service/CartDomainService.js
import ItemDetail from '../entities/ItemDetail.js';

export default class CartDomainService {
  constructor({ customerGateway, productGateway }) {
    this.customerGateway = customerGateway;
    this.productGateway = productGateway;
  }

  async getCartForCustomer(customerId) {
    const cartItems = await this.customerGateway.getCartItems(customerId);
    if (cartItems.length === 0) return [];
    
    const productIds = cartItems.map(item => item.productId);
    const products = await this.productGateway.getProductsByIds(productIds);
    
    // Combine cart items with product details
    return cartItems.map(item => {
      const product = products.find(p => String(p._id) === String(item.productId));
      console.log("hellow")
      return {
        ...item,
        product: product || null
      };
    });
  }

  async addItem(customerId, productId, itemDetails = {}) {
    // Verify product exists before adding
    const product = await this.productGateway.getProductById(productId);
    if (!product) throw new Error('Product not found');
    
    const itemDetail = new ItemDetail({
      productId,
      quantity: itemDetails.quantity || 1,
      color: itemDetails.color || null,
      size: itemDetails.size || null
    });
    
    await this.customerGateway.addItemToCart(customerId, itemDetail);
    return this.getCartForCustomer(customerId);
  }

  async updateItem(customerId, productId, itemDetails) {
    const itemDetail = new ItemDetail({
      productId,
      quantity: itemDetails.quantity,
      color: itemDetails.color,
      size: itemDetails.size
    });
    
    await this.customerGateway.updateItemInCart(customerId, productId, itemDetail);
    return this.getCartForCustomer(customerId);
  }

  async removeItem(customerId, productId) {
    await this.customerGateway.removeItemFromCart(customerId, productId);
    return this.getCartForCustomer(customerId);
  }
}
