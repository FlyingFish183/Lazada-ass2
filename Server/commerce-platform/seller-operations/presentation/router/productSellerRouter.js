// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/presentation/router/productSellerRouter.js
import express from 'express';
import ProductSellerController from '../controller/productSellerController.js';
import OrderModel from '../../../ordering/infrastructure/models/orderSchema.js';
import { addProductValidation, updateProductValidation, debugRequest } from '../middleware/productValidationMiddleware.js';
import { validationResult } from 'express-validator';
// Reuse identity-access auth for JWT + role
import { AuthMiddleware, requireSeller } from '../../../identity-access/presentation/middleware/authMiddleware.js';
import { uploadProductImages } from '../../../identity-access/presentation/middleware/uploadMiddleware.js';

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, error: errors.array() });
  }
  next();
};

// GET /seller/products
router.get(
  '/listproducts',
  AuthMiddleware.authenticate,
  requireSeller,
  ProductSellerController.listProducts
);

// GET /seller/orders - list orders related to this seller's products
router.get(
  '/orders',
  AuthMiddleware.authenticate,
  requireSeller,
  async (req, res) => {
    try {
      const sellerId = req.user.userId;
      // Find orders that contain items whose product.sellerId == sellerId
      const orders = await OrderModel.find({
        'items.productId': { $exists: true }
      })
      .populate('items.productId', 'name price img sellerId')
      .sort({ createdAt: -1 });

      const filtered = orders.filter(o =>
        o.items.some(it => it.productId && it.productId.sellerId?.toString() === sellerId)
      );

      res.json({ success: true, orders: filtered });
    } catch (err) {
      console.error('List seller orders error:', err);
      res.status(500).json({ success: false, error: 'Failed to fetch seller orders' });
    }
  }
);

// POST /seller/products
router.post(
  '/addproducts',
  AuthMiddleware.authenticate,
  requireSeller,
  uploadProductImages,
  debugRequest,
  addProductValidation,
  validate,
  ProductSellerController.addProduct
);

// PUT /seller/products/:id
router.put(
  '/updateproducts/:id',
  AuthMiddleware.authenticate,
  requireSeller,
  uploadProductImages,
  updateProductValidation,
  validate,
  ProductSellerController.updateProduct
);

// DELETE /seller/products/:id
router.delete(
  '/deleteproducts/:id',
  AuthMiddleware.authenticate,
  requireSeller,
  ProductSellerController.deleteProduct
);

export default router;

