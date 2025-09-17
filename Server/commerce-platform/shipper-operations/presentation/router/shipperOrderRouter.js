// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import express from 'express';
import { ShipperOrderController } from '../controller/ShipperOrderController.js';
import { AuthMiddleware } from '../../../identity-access/presentation/middleware/authMiddleware.js';

const router = express.Router();
const controller = new ShipperOrderController();

// All routes require authentication
router.use(AuthMiddleware.authenticate);

// Get pending orders for a specific hub
router.get('/hub/:hubId/orders', (req, res) => controller.getHubOrders(req, res));

// Get orders assigned to the authenticated shipper
router.get('/my-orders', (req, res) => controller.getMyOrders(req, res));

// Get active orders (SHIPPED status) for the authenticated shipper
router.get('/my-orders/active', (req, res) => controller.getMyActiveOrders(req, res));

// Get delivered orders (DELIVERED status) for the authenticated shipper
router.get('/my-orders/delivered', (req, res) => controller.getMyDeliveredOrders(req, res));

// Accept an order for shipping (PENDING -> SHIPPED)
router.post('/orders/:orderId/accept', (req, res) => controller.acceptOrder(req, res));

// Update order status (DELIVERED, CANCELLED)
router.put('/orders/:orderId/status', (req, res) => controller.updateOrderStatus(req, res));

export default router;
