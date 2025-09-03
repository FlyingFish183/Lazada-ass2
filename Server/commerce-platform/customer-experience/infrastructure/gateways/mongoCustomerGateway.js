// customer-experience/infrastructure/gateways/mongoCustomerGateway.js
import mongoose from 'mongoose';
import CustomerModel from '../../../identity-access/infrastructure/models/customerSchema.js';
import CustomerGateway from '../../domain/gateways/CustomerGateway.js';
import ItemDetail from '../../domain/entities/ItemDetail.js';

export default class MongoCustomerGateway extends CustomerGateway {
  async addItemToCart(userId, itemDetail) {
    const customer = await CustomerModel.findById(userId);
    if (!customer) throw new Error('Customer not found');

    // Check if item already exists in cart
    const existingItemIndex = customer.shoppingCart.findIndex(
      item => String(item.productId) === String(itemDetail.productId) && 
              item.color === itemDetail.color && 
              item.size === itemDetail.size
    );

    if (existingItemIndex >= 0) {
      // Update quantity if same product with same color/size exists
      customer.shoppingCart[existingItemIndex].quantity += itemDetail.quantity;
    } else {
      // Add new item to cart
      customer.shoppingCart.push({
        productId: new mongoose.Types.ObjectId(itemDetail.productId),
        quantity: itemDetail.quantity,
        color: itemDetail.color,
        size: itemDetail.size
      });
    }

    await customer.save();
    return customer.shoppingCart;
  }

  async updateItemInCart(userId, productId, itemDetail) {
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
          'shoppingCart.$.size': itemDetail.size
        }
      },
      { new: true }
    );
    if (!updated) throw new Error('Item not found in cart');
    return updated.shoppingCart;
  }

  async removeItemFromCart(userId, productId) {
    const updated = await CustomerModel.findByIdAndUpdate(
      userId,
      { $pull: { shoppingCart: { productId: new mongoose.Types.ObjectId(productId) } } },
      { new: true }
    );
    if (!updated) throw new Error('Customer not found');
    return updated.shoppingCart;
  }

  async getCartItems(userId) {
    const customer = await CustomerModel.findById(userId).select('shoppingCart').lean();
    if (!customer) throw new Error('Customer not found');
    return customer.shoppingCart || [];
  }
}
