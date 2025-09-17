// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/infrastructure/repositories/MongoOrderRepository.js
import OrderRepository from '../../domain/repositories/OrderRepository.js';
import OrderModel from '../models/orderSchema.js';
import { Order } from '../../domain/aggregates/Order-aggregate.js';
import mongoose from 'mongoose';
import { ProductModel } from '../../../seller-operations/infrastructure/models/productSchema.js';
import SellerModel from '../../../identity-access/infrastructure/models/sellerSchema.js';

export default class MongoOrderRepository extends OrderRepository {
  async save(order) {
    const orderData = order.toPrimitives();
    
    if (order.orderId) {
      // Update existing order
      console.log('Updating existing order:', order.orderId);
      
      // Convert productId strings to ObjectId for Mongoose in update operation too
      const itemsWithObjectId = orderData.items.map(item => ({
        ...item,
        productId: new mongoose.Types.ObjectId(item.productId)
      }));
      
      const updatedOrder = await OrderModel.findByIdAndUpdate(
        order.orderId,
        {
          customerId: orderData.customerId,
          items: itemsWithObjectId,
          address: orderData.address,
          totalAmount: orderData.totalAmount,
          deliveryInfo: orderData.deliveryInfo,
          status: orderData.status.toUpperCase()
        },
        { new: true }
      );
      return Order.fromPrimitives({ ...updatedOrder.toObject(), orderId: updatedOrder._id });
    } else {
      // Create new order - MongoDB will auto-generate _id
      console.log('Order data being saved:', JSON.stringify(orderData, null, 2));
      
      // Convert productId strings to ObjectId for Mongoose
      const itemsWithObjectId = orderData.items.map(item => ({
        ...item,
        productId: new mongoose.Types.ObjectId(item.productId)
      }));
      
      const newOrder = new OrderModel({
        customerId: orderData.customerId,
        items: itemsWithObjectId,
        address: orderData.address,
        totalAmount: orderData.totalAmount,
        deliveryInfo: orderData.deliveryInfo,
        status: orderData.status.toUpperCase()
      });
      const savedOrder = await newOrder.save();

      // After creating an order, append this order to each related seller's orders array
      try {
        const productIds = itemsWithObjectId.map(i => i.productId);
        const products = await ProductModel.find({ _id: { $in: productIds } }, { _id: 1, sellerId: 1 });
        const uniqueSellerIds = [...new Set(products.map(p => p.sellerId?.toString()).filter(Boolean))];

        await Promise.all(
          uniqueSellerIds.map(sellerId =>
            SellerModel.findByIdAndUpdate(
              sellerId,
              { $addToSet: { orders: savedOrder._id } },
              { new: false }
            )
          )
        );
      } catch (linkErr) {
        console.error('Failed to link order to sellers:', linkErr);
      }

      return Order.fromPrimitives({ ...savedOrder.toObject(), orderId: savedOrder._id });
    }
  }

  async findById(orderId) {
    const order = await OrderModel.findById(orderId)
      .populate('items.productId', 'name price img color size');
    if (!order) return null;
    return Order.fromPrimitives({ ...order.toObject(), orderId: order._id });
  }

  async findByCustomerId(customerId) {
    const orders = await OrderModel.find({ customerId })
      .populate('items.productId', 'name price img color size')
      .sort({ createdAt: -1 });
    return orders.map(order => 
      Order.fromPrimitives({ ...order.toObject(), orderId: order._id })
    );
  }

  async updateStatus(orderId, status) {
    const updatedOrder = await OrderModel.findByIdAndUpdate(
      orderId,
      { status: status.toUpperCase() },
      { new: true }
    ).populate('items.productId', 'name price img color size');
    if (!updatedOrder) return null;
    return Order.fromPrimitives({ ...updatedOrder.toObject(), orderId: updatedOrder._id });
  }
}
