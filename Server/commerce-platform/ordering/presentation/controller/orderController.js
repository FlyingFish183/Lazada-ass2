// customer-experience/presentation/controller/orderController.js
import OrderService from '../../application/OrderService.js';

const service = new OrderService();

class OrderController {
  static async createOrder(req, res) {
    try {
      const customerId = req.user.userId;
      const order = await service.createOrder(customerId);
      res.status(201).json({ 
        success: true, 
        message: 'Order created successfully',
        order 
      });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error.message 
      });
    }
  }

  static async viewOrders(req, res) {
    try {
      const customerId = req.user.userId;
      const orders = await service.viewOrders(customerId);
      res.json({ 
        success: true, 
        orders 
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
      const order = await service.getOrderById(customerId, orderId);
      res.json({ 
        success: true, 
        order 
      });
    } catch (error) {
      res.status(404).json({ 
        success: false, 
        error: error.message 
      });
    }
  }
}

export default OrderController;
