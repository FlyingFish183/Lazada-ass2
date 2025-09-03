// ordering/presentation/controller/OrderController.js
import OrderService from '../../application/OrderService.js';

const service = new OrderService();

class OrderController {
  static async createOrder(req, res) {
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

      const order = await service.createOrder(customerId, items, shippingAddress);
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

  static async getOrders(req, res) {
    try {
      const customerId = req.user.userId;
      const orders = await service.getCustomerOrders(customerId);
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

  static async getOrderById(req, res) {
    try {
      const customerId = req.user.userId;
      const { orderId } = req.params;
      const order = await service.getOrderById(orderId, customerId);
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

  static async updateOrderStatus(req, res) {
    try {
      const customerId = req.user.userId;
      const { orderId } = req.params;
      const { status } = req.body;
      
      const order = await service.updateOrderStatus(orderId, status, customerId);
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

export default OrderController;
