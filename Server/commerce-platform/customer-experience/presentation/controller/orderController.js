// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customer-experience/presentation/controller/orderController.js
import OrderService from '../../application/OrderService.js';

const service = new OrderService();

class OrderController {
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
