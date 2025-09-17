// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customer-experience/infrastructure/gateways/mongoCustomerGateway.js
import mongoose from 'mongoose';
import CustomerModel from '../../../identity-access/infrastructure/models/customerSchema.js';
import { ProductModel } from '../../../seller-operations/infrastructure/models/productSchema.js';
import CustomerGateway from '../../domain/gateways/CustomerGateway.js';
import ItemDetail from '../../domain/entities/ItemDetail.js';

export default class MongoCustomerGateway extends CustomerGateway {
  async addItemToCart(userId, itemDetail) {
    const customer = await CustomerModel.findById(userId);
    if (!customer) throw new Error('Customer not found');

    // Get product details to calculate price and subTotal
    const product = await ProductModel.findById(itemDetail.productId);
    if (!product) throw new Error('Product not found');

    // Use a default price if product doesn't have price (for existing products)
    const price = product.price || 99.99; // Default price for products without price
    const subTotal = price * itemDetail.quantity;

    // Check if item already exists in cart
    const existingItemIndex = customer.shoppingCart.findIndex(
      item => String(item.productId) === String(itemDetail.productId) && 
              item.color === itemDetail.color && 
              item.size === itemDetail.size
    );

    if (existingItemIndex >= 0) {
      // Update quantity if same product with same color/size exists
      const newQuantity = customer.shoppingCart[existingItemIndex].quantity + itemDetail.quantity;
      customer.shoppingCart[existingItemIndex].quantity = newQuantity;
      customer.shoppingCart[existingItemIndex].subTotal = price * newQuantity;
    } else {
      // Add new item to cart
      const newItem = {
        productId: itemDetail.productId,
        quantity: itemDetail.quantity,
        color: itemDetail.color,
        size: itemDetail.size,
        price: price,
        subTotal: subTotal
      };
      customer.shoppingCart.push(newItem);
    }

    await customer.save();
    return customer.shoppingCart;
  }

  async updateItemInCart(userId, productId, itemDetail) {
    // Get product details to calculate price and subTotal
    const product = await ProductModel.findById(productId);
    if (!product) throw new Error('Product not found');

    // Use a default price if product doesn't have price (for existing products)
    const price = product.price || 99.99; // Default price for products without price
    const subTotal = price * itemDetail.quantity;

    const updated = await CustomerModel.findOneAndUpdate(
      { 
        _id: userId, 
        'shoppingCart.productId': productId,
        'shoppingCart.color': itemDetail.color,
        'shoppingCart.size': itemDetail.size
      },
      { 
        $set: { 
          'shoppingCart.$.quantity': itemDetail.quantity,
          'shoppingCart.$.color': itemDetail.color,
          'shoppingCart.$.size': itemDetail.size,
          'shoppingCart.$.price': price,
          'shoppingCart.$.subTotal': subTotal
        }
      },
      { new: true }
    );
    if (!updated) throw new Error('Item not found in cart');
    return updated.shoppingCart;
  }

  async removeItemFromCart(userId, productId) {
    console.log(`Removing item from cart - Customer: ${userId}, Product: ${productId}`);
    
    // First check what's actually in the cart
    const customer = await CustomerModel.findById(userId).select('shoppingCart');
    console.log('Current cart items:', JSON.stringify(customer?.shoppingCart, null, 2));
    
    // Try multiple approaches to match the productId
    const updated = await CustomerModel.findByIdAndUpdate(
      userId,
      { 
        $pull: { 
          shoppingCart: { 
            $or: [
              { productId: productId },           // String format
              { productId: new mongoose.Types.ObjectId(productId) }  // ObjectId format
            ]
          } 
        } 
      },  
      { new: true }
    );
    
    console.log(`Cart removal result - Found customer: ${!!updated}, Cart length: ${updated?.shoppingCart?.length || 0}`);
    
    if (!updated) throw new Error('Customer not found');
    return updated.shoppingCart;
  }

  async getCartItems(userId) {
    const customer = await CustomerModel.findById(userId).select('shoppingCart').lean();
    if (!customer) throw new Error('Customer not found');
    return customer.shoppingCart || [];
  }
}
