// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/infrastructure/gateways/CustomerGatewayImpl.js
import CustomerGateway from '../../domain/gateways/CustomerGateway.js';
import CustomerModel from '../../../identity-access/infrastructure/models/customerSchema.js';
import mongoose from 'mongoose';

export default class CustomerGatewayImpl extends CustomerGateway {
  async getCustomerCart(customerId) {
    const customer = await CustomerModel.findById(customerId).select('shoppingCart');
    if (!customer) {
      throw new Error('Customer not found');
    }
    return customer.shoppingCart || [];
  }

  async clearCustomerCart(customerId) {
    await CustomerModel.findByIdAndUpdate(
      customerId,
      { $set: { shoppingCart: [] } },
      { new: true }
    );
  }

  async removeItemFromCart(customerId, productId, color, size) {
    console.log(`Removing item from cart - Customer: ${customerId}, Product: ${productId}, Color: ${color}, Size: ${size}`);
    
    // First, let's see what's actually in the cart
    const customer = await CustomerModel.findById(customerId).select('shoppingCart');
    console.log('Current cart contents:', JSON.stringify(customer?.shoppingCart, null, 2));
    
    // Handle the nested structure we see in the actual data
    const pullCondition = { 
      "0.productId": productId, // Match the nested structure
      "0.color": color,
      "0.size": size
    };

    console.log('Pull condition:', JSON.stringify(pullCondition, null, 2));
    
    const result = await CustomerModel.findOneAndUpdate(
      { _id: customerId },
      { $pull: { shoppingCart: pullCondition } },
      { new: true }
    );
    
    console.log(`Cart updated. Customer now has ${result?.shoppingCart?.length || 0} items in cart`);
    console.log('Updated cart contents:', JSON.stringify(result?.shoppingCart, null, 2));
    return result;
  }

  async addOrderToCustomer(customerId, orderId) {
    console.log(`Adding order ${orderId} to customer ${customerId}`);
    const result = await CustomerModel.findByIdAndUpdate(
      customerId,
      { $push: { order: orderId } }, 
      { new: true }
    );
    console.log(`Order added to customer. Customer now has ${result?.order?.length || 0} orders`);
    return result;
  }

  async getCustomerById(customerId) {
    const customer = await CustomerModel.findById(customerId);
    if (!customer) return null;
    
    return {
      id: customer._id,
      email: customer.email,
      fullname: customer.fullname,
      phone: customer.phone
    };
  }
}
