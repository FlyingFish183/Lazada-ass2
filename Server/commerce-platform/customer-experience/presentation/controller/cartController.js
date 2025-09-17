// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import ShoppingCardService from '../../application/ShoppingCardService.js';

const service = new ShoppingCardService();

class CartController {
  static async list(req, res) {
    try {
      const userId = req.user.userId;
      const cart = await service.getCart(userId);
      // Return cart items directly in the expected format
      res.json({ success: true, items: cart });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async add(req, res) {
    try {
      const userId = req.user.userId;
      const { productId } = req.params;
      const { quantity, color, size } = req.body || {};
      const cart = await service.add(userId, productId, { quantity, color, size });
      res.status(201).json({ success: true, cart });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const userId = req.user.userId;
      const { productId } = req.params;
      const { quantity, color, size } = req.body || {};
      const cart = await service.update(userId, productId, { quantity, color, size });
      res.json({ success: true, cart });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async remove(req, res) {
    try {
      const userId = req.user.userId;
      const { productId } = req.params;
      const cart = await service.remove(userId, productId);
      res.json({ success: true, cart });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

export default CartController;
