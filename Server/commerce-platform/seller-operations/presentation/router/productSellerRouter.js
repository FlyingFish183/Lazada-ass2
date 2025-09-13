// seller-operations/presentation/router/productSellerRouter.js
import express from 'express';
import ProductSellerController from '../controller/productSellerController.js';
import { addProductValidation, updateProductValidation } from '../middleware/productValidationMiddleware.js';
import { validationResult } from 'express-validator';
// Reuse identity-access auth for JWT + role
import { AuthMiddleware, requireSeller } from '../../../identity-access/presentation/middleware/authMiddleware.js';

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

// POST /seller/products
router.post(
  '/addproducts',
  AuthMiddleware.authenticate,
  requireSeller,
  addProductValidation,
  validate,
  ProductSellerController.addProduct
);

// PUT /seller/products/:id
router.put(
  '/updateproducts/:id',
  AuthMiddleware.authenticate,
  requireSeller,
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

