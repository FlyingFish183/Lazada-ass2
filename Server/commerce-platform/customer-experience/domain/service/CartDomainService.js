// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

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
    
    // Combine cart items with product details in frontend-expected format
    return cartItems.map(item => {
      const product = products.find(p => String(p._id) === String(item.productId));
      
      if (!product) return null;
      
      return {
        productId: item.productId,
        quantity: item.quantity || 1,
        selectedColor: item.color,
        selectedSize: item.size,
        // Product details
        name: product.name,
        price: product.price,
        img: product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        category: product.category,
        sellerId: product.sellerId,
        // Additional fields for display
        shopId: product.sellerId,
        shopName: "Shop Name", // TODO: Get actual shop name from seller service
        shopImg: null // TODO: Get actual shop image from seller service
      };
    }).filter(item => item !== null); // Remove null items where product wasn't found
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
