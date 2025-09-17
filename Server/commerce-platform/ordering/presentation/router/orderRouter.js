// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// ordering/presentation/router/orderRouter.js
import express from 'express';
import { validationResult, body } from 'express-validator';
import OrderController from '../controller/OrderController.js';
import { AuthMiddleware, requireCustomer } from '../../../identity-access/presentation/middleware/authMiddleware.js';

export default function createOrderRouter(hubApplicationService) {
  const router = express.Router();
  const orderController = new OrderController(hubApplicationService);

  const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: errors.array() });
    }
    next();
  };

  const orderValidation = [
    body('items').isArray({ min: 1 }).withMessage('Items array is required and must not be empty'),
    body('items.*.productId').notEmpty().withMessage('Product ID is required for each item'),
    body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
    body('items.*.price').isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('items.*.color').optional().isString(),
    body('items.*.size').optional().isString(),
    body('shippingAddress.name').notEmpty().withMessage('Name is required'),
    body('shippingAddress.phone').notEmpty().withMessage('Phone is required'),
    body('shippingAddress.street').notEmpty().withMessage('Street is required'),
    body('shippingAddress.city').notEmpty().withMessage('City is required'),
    body('shippingAddress.country').notEmpty().withMessage('Country is required'),
    body('shippingAddress.postalCode').optional().isString()
  ];

  const statusValidation = [
    body('status').isIn(['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'])
      .withMessage('Invalid status')
  ];

  // POST /orders - Create order from specific items
  router.post(
    '/',
    AuthMiddleware.authenticate,
    requireCustomer,
    orderValidation,
    validate,
    (req, res) => orderController.createOrder(req, res)
  );

  // GET /orders - Get all customer orders
  router.get(
    '/',
    AuthMiddleware.authenticate,
    requireCustomer,
    (req, res) => orderController.getOrders(req, res)
  );

  // GET /orders/active - Get all active orders
  router.get(
    '/active',
    AuthMiddleware.authenticate,
    requireCustomer,
    (req, res) => orderController.getActiveOrders(req, res)
  );

  // GET /orders/:orderId - Get specific order
  router.get(
    '/:orderId',
    AuthMiddleware.authenticate,
    requireCustomer,
    (req, res) => orderController.getOrderById(req, res)
  );

  // PUT /orders/:orderId/status - Update order status
  router.put(
    '/:orderId/status',
    AuthMiddleware.authenticate,
    requireCustomer,
    statusValidation,
    validate,
    (req, res) => orderController.updateOrderStatus(req, res)
  );

  // Health check endpoint
  router.get('/_ping', (req, res) => res.json({ ok: true }));

  return router;
}