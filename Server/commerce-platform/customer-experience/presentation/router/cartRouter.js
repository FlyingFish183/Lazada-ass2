// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import express from 'express';
import { validationResult, body } from 'express-validator';
import CartController from '../controller/cartController.js';
import { AuthMiddleware, requireCustomer } from '../../../identity-access/presentation/middleware/authMiddleware.js';

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, error: errors.array() });
  }
  next();
};

const itemValidation = [
  body('quantity').optional().isInt({ min: 1 }).withMessage('quantity must be a positive integer'),
  body('color').optional().isString(),
  body('size').optional().isString(),
];

// GET /customer/cart
router.get(
  '/',
  AuthMiddleware.authenticate,
  requireCustomer,
  CartController.list
);
router.get('/_ping', (req, res) => res.json({ ok: true }));

// POST /customer/cart/:productId
router.post(
  '/:productId',
  AuthMiddleware.authenticate,
  requireCustomer,
  itemValidation,
  validate,
  CartController.add
);

// PUT /customer/cart/:productId
router.put(
  '/:productId',
  AuthMiddleware.authenticate,
  requireCustomer,
  itemValidation,
  validate,
  CartController.update
);

// DELETE /customer/cart/:productId
router.delete(
  '/:productId',
  AuthMiddleware.authenticate,
  requireCustomer,
  CartController.remove
);

export default router;
