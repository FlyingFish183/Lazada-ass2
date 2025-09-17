// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// ordering/presentation/controller/OrderController.js
import OrderService from '../../application/OrderService.js';

export default class OrderController {
  constructor(hubApplicationService) {
    this.orderService = new OrderService(hubApplicationService);
  }

  async createOrder(req, res) {
    try {
      const customerId = req.user.userId;
      const { items, shippingAddress } = req.body;
      
      if (!shippingAddress) {
        return res.status(400).json({
          success: false,
          error: 'Shipping address is required'
        });
      }

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Items are required'
        });
      }

      const order = await this.orderService.createOrder(customerId, items, shippingAddress);
      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        order: order.toPrimitives()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getOrders(req, res) {
    try {
      const customerId = req.user.userId;
      const orders = await this.orderService.getCustomerOrders(customerId);
      res.json({
        success: true,
        orders: orders.map(order => order.toPrimitives())
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  getActiveOrders(req, res) {
    const orders = this.service
      .getOrdersForCustomer(req.user.id)
      .filter(order =>
        ["PENDING", "CONFIRMED", "SHIPPED"].includes(order.status)
      );

    res.json(orders);
  }

  async getOrderById(req, res) {
    try {
      const customerId = req.user.userId;
      const { orderId } = req.params;
      const order = await this.orderService.getOrderById(orderId, customerId);
      res.json({
        success: true,
        order: order.toPrimitives()
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateOrderStatus(req, res) {
    try {
      const customerId = req.user.userId;
      const { orderId } = req.params;
      const { status } = req.body;
      
      const order = await this.orderService.updateOrderStatus(orderId, status, customerId);
      res.json({
        success: true,
        message: 'Order status updated successfully',
        order: order.toPrimitives()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}
