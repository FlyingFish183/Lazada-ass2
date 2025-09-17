// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { ShipperOrderService } from '../../application/ShipperOrderService.js';
import MongoShipperOrderRepository from '../../infrastructure/repositories/MongoShipperOrderRepository.js';

export class ShipperOrderController {
    constructor() {
        const repository = new MongoShipperOrderRepository();
        this.shipperOrderService = new ShipperOrderService(repository);
    }

    /**
     * Get pending orders for shipper's hub
     */
    async getHubOrders(req, res) {
        try {
            const { hubId } = req.params;
            const orders = await this.shipperOrderService.getPendingOrdersForHub(hubId);
            
            res.json({
                success: true,
                message: 'Hub orders retrieved successfully',
                data: orders
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Get orders assigned to the authenticated shipper
     */
    async getMyOrders(req, res) {
        try {
            const shipperId = req.user.userId;
            const orders = await this.shipperOrderService.getOrdersForShipper(shipperId);
            
            res.json({
                success: true,
                message: 'Shipper orders retrieved successfully',
                data: orders
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Get active orders (SHIPPED status) for the authenticated shipper
     */
    async getMyActiveOrders(req, res) {
        try {
            const shipperId = req.user.userId;
            const orders = await this.shipperOrderService.getOrdersForShipperByStatus(shipperId, 'SHIPPED');
            
            res.json({
                success: true,
                message: 'Active orders retrieved successfully',
                data: orders
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Get delivered orders (DELIVERED status) for the authenticated shipper
     */
    async getMyDeliveredOrders(req, res) {
        try {
            const shipperId = req.user.userId;
            const orders = await this.shipperOrderService.getOrdersForShipperByStatus(shipperId, 'DELIVERED');
            
            res.json({
                success: true,
                message: 'Delivered orders retrieved successfully',
                data: orders
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Accept an order for shipping
     */
    async acceptOrder(req, res) {
        try {
            const { orderId } = req.params;
            const shipperId = req.user.userId;
            
            const updatedOrder = await this.shipperOrderService.acceptOrder(orderId, shipperId);
            
            res.json({
                success: true,
                message: 'Order accepted successfully',
                data: updatedOrder
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Update order status (delivered, cancelled)
     */
    async updateOrderStatus(req, res) {
        try {
            const { orderId } = req.params;
            const { status, reason } = req.body;
            const shipperId = req.user.userId;

            if (!status) {
                return res.status(400).json({
                    success: false,
                    error: 'Status is required'
                });
            }

            if (!['DELIVERED', 'CANCELLED'].includes(status)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid status. Must be DELIVERED or CANCELLED'
                });
            }

            const updatedOrder = await this.shipperOrderService.updateOrderStatus(
                orderId, 
                shipperId, 
                status, 
                reason
            );
            
            res.json({
                success: true,
                message: `Order status updated to ${status}`,
                data: updatedOrder
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
}
