// ordering/infrastructure/gateways/CustomerGatewayImpl.js
import CustomerGateway from '../../domain/gateways/CustomerGateway.js';
import CustomerModel from '../../../identity-access/infrastructure/models/customerSchema.js';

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
    const query = { _id: customerId };
    const pullCondition = { productId };
    
    // Add color and size to pull condition if they exist
    if (color) pullCondition.color = color;
    if (size) pullCondition.size = size;

    await CustomerModel.findOneAndUpdate(
      query,
      { $pull: { shoppingCart: pullCondition } },
      { new: true }
    );
  }

  async addOrderToCustomer(customerId, orderId) {
    await CustomerModel.findByIdAndUpdate(
      customerId,
      { $push: { orders: orderId } },
      { new: true }
    );
  }

  async getCustomerById(customerId) {
    const customer = await CustomerModel.findById(customerId);
    if (!customer) return null;
    
    return {
      id: customer._id,
      email: customer.email,
      firstName: customer.firstName,
      lastName: customer.lastName
    };
  }
}
