// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/infrastructure/gateways/ProductGatewayImpl.js
import ProductGateway from '../../domain/gateways/ProductGateway.js';
import { ProductModel } from '../../../seller-operations/infrastructure/models/productSchema.js';

export default class ProductGatewayImpl extends ProductGateway {
  async getProductById(productId) {
    const product = await ProductModel.findById(productId);
    if (!product) return null;
    
    return {
      id: product._id,
      name: product.name,
      price: product.price,
      stock: product.quantity, 
      description: product.description
    };
  }

  async updateProductQuantity(productId, quantityChange) {
    const product = await ProductModel.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    const newStock = product.quantity + quantityChange; 
    if (newStock < 0) {
      throw new Error('Insufficient stock');
    }

    await ProductModel.findByIdAndUpdate(
      productId,
      { quantity: newStock }, 
      { new: true }
    );
  }

  async validateProductsStock(cartItems) {
    for (const item of cartItems) {
      const product = await this.getProductById(item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`);
      }
    }
  }
}
