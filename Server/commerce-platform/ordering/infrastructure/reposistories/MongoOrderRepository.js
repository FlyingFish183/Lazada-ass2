// ordering/infrastructure/repositories/MongoOrderRepository.js
import OrderRepository from '../../domain/repositories/OrderRepository.js';
import OrderModel from '../models/orderSchema.js';
import { Order } from '../../domain/aggregates/Order-aggregate.js';
import { v4 as uuidv4 } from 'uuid';

export default class MongoOrderRepository extends OrderRepository {
  async save(order) {
    const orderData = order.toPrimitives();
    
    if (order.orderId) {
      // Update existing order
      const updatedOrder = await OrderModel.findOneAndUpdate(
        { orderId: order.orderId },
        {
          customerId: orderData.customerId,
          items: orderData.items,
          address: orderData.address,
          totalAmount: orderData.totalAmount,
          status: orderData.status.toUpperCase()
        },
        { new: true }
      );
      return Order.fromPrimitives({ ...updatedOrder.toObject(), orderId: updatedOrder.orderId });
    } else {
      // Create new order
      const orderId = uuidv4();
      const newOrder = new OrderModel({
        orderId,
        customerId: orderData.customerId,
        items: orderData.items,
        address: orderData.address,
        totalAmount: orderData.totalAmount,
        status: orderData.status.toUpperCase()
      });
      const savedOrder = await newOrder.save();
      return Order.fromPrimitives({ ...savedOrder.toObject(), orderId: savedOrder.orderId });
    }
  }

  async findById(orderId) {
    const order = await OrderModel.findOne({ orderId });
    if (!order) return null;
    return Order.fromPrimitives({ ...order.toObject(), orderId: order.orderId });
  }

  async findByCustomerId(customerId) {
    const orders = await OrderModel.find({ customerId }).sort({ createdAt: -1 });
    return orders.map(order => 
      Order.fromPrimitives({ ...order.toObject(), orderId: order.orderId })
    );
  }

  async updateStatus(orderId, status) {
    const updatedOrder = await OrderModel.findOneAndUpdate(
      { orderId },
      { status: status.toUpperCase() },
      { new: true }
    );
    if (!updatedOrder) return null;
    return Order.fromPrimitives({ ...updatedOrder.toObject(), orderId: updatedOrder.orderId });
  }
}
