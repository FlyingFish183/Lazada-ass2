// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import OrderGatewayImpl from '../infrastructure/gateways/OrderGatewayImpl.js';
import ShipperModel from '../../identity-access/infrastructure/models/shipperSchema.js';

export class ShipperOrderService {
    constructor(shipperOrderRepository) {
        this.shipperOrderRepository = shipperOrderRepository;
        this.orderGateway = new OrderGatewayImpl();
    }

    /**
     * Get pending orders for a specific hub
     * @param {string} hubId - The hub ID
     * @returns {Promise<Array>}
     */
    async getPendingOrdersForHub(hubId) {
        try {
            return await this.shipperOrderRepository.findByHubId(hubId, 'PENDING');
        } catch (error) {
            throw new Error(`Failed to get pending orders for hub: ${error.message}`);
        }
    }

    /**
     * Get orders assigned to a specific shipper
     * @param {string} shipperId - The shipper ID
     * @returns {Promise<Array>}
     */
    async getOrdersForShipper(shipperId) {
        try {
            return await this.shipperOrderRepository.findByShipperId(shipperId);
        } catch (error) {
            throw new Error(`Failed to get orders for shipper: ${error.message}`);
        }
    }

    /**
     * Get orders assigned to a specific shipper by status
     * @param {string} shipperId - The shipper ID
     * @param {string} status - The order status (SHIPPED, DELIVERED, etc.)
     * @returns {Promise<Array>}
     */
    async getOrdersForShipperByStatus(shipperId, status) {
        try {
            return await this.shipperOrderRepository.findByShipperIdAndStatus(shipperId, status);
        } catch (error) {
            throw new Error(`Failed to get orders for shipper by status: ${error.message}`);
        }
    }

    /**
     * Accept an order for shipping
     * Flow: 1) Update order status to SHIPPED, 2) Add order to shipper's order list, 3) Update delivery info
     * @param {string} orderId - The order ID
     * @param {string} shipperId - The shipper ID
     * @returns {Promise<Object>}
     */
    async acceptOrder(orderId, shipperId) {
        try {
            // 1. Get the order to validate it can be accepted
            const order = await this.shipperOrderRepository.findById(orderId);
            if (!order) {
                throw new Error('Order not found');
            }

            // 2. Simple status validation
            if (order.status !== 'PENDING') {
                throw new Error(`Order cannot be accepted. Current status: ${order.status}`);
            }

            // 3. Get shipper details for delivery info
            const shipper = await ShipperModel.findById(shipperId).select('fullname phone');
            
            if (!shipper) {
                throw new Error('Shipper not found');
            }

            // 4. Update order status to SHIPPED and delivery info in one operation
            const deliveryInfo = {
                shipperId: shipperId,
                shipperName: shipper.fullname,
                shipperPhone: shipper.phone,
                hubId: order.deliveryInfo?.hubId
            };

            const updatedOrder = await this.orderGateway.updateOrderWithDeliveryInfo(
                orderId, 
                'SHIPPED', 
                deliveryInfo
            );

            // 5. Add order to shipper's order list
            await ShipperModel.findByIdAndUpdate(
                shipperId,
                { $addToSet: { orders: orderId } },
                { new: true }
            );

            return updatedOrder;
        } catch (error) {
            console.error('Error in acceptOrder:', error);
            throw new Error(`Failed to accept order: ${error.message}`);
        }
    }

    /**
     * Update order status (delivered, cancelled)
     * @param {string} orderId - The order ID
     * @param {string} shipperId - The shipper ID
     * @param {string} newStatus - The new status (DELIVERED, CANCELLED)
     * @param {string} reason - Optional reason for cancellation
     * @returns {Promise<Object>}
     */
    async updateOrderStatus(orderId, shipperId, newStatus, reason = null) {
        try {
            const order = await this.shipperOrderRepository.findById(orderId);
            if (!order) {
                throw new Error('Order not found');
            }

            // Simple validation - check if shipper is authorized and status is valid
            if (order.deliveryInfo?.shipperId !== shipperId) {
                throw new Error('Shipper not authorized to update this order');
            }

            if (order.status !== 'SHIPPED') {
                throw new Error(`Cannot update order. Current status: ${order.status}. Must be SHIPPED.`);
            }

            // Validate new status
            if (!['DELIVERED', 'CANCELLED'].includes(newStatus)) {
                throw new Error(`Invalid status: ${newStatus}`);
            }

            // Update order status via gateway
            return await this.orderGateway.updateOrderStatus(orderId, newStatus);
        } catch (error) {
            throw new Error(`Failed to update order status: ${error.message}`);
        }
    }
}
