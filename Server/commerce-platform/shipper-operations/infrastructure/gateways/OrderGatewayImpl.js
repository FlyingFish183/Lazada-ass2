// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import OrderGateway from '../../domain/gateways/OrderGateway.js';
import OrderModel from '../../../ordering/infrastructure/models/orderSchema.js';

/**
 * Implementation of OrderGateway for updating orders in shipper-operations context
 */
export default class OrderGatewayImpl extends OrderGateway {
    /**
     * Update delivery information for an order
     * @param {string} orderId - The order ID
     * @param {Object} deliveryInfo - Delivery information to update
     * @returns {Promise<Object>} Updated order
     */
    async updateDeliveryInfo(orderId, deliveryInfo) {
        try {
            const updateQuery = {};
            
            // Build update query for nested deliveryInfo fields
            if (deliveryInfo.shipperId) {
                updateQuery['deliveryInfo.shipperId'] = deliveryInfo.shipperId;
            }
            if (deliveryInfo.shipperName) {
                updateQuery['deliveryInfo.shipperName'] = deliveryInfo.shipperName;
            }
            if (deliveryInfo.shipperPhone) {
                updateQuery['deliveryInfo.shipperPhone'] = deliveryInfo.shipperPhone;
            }
            if (deliveryInfo.hubId) {
                updateQuery['deliveryInfo.hubId'] = deliveryInfo.hubId;
            }
            
            updateQuery['updatedAt'] = new Date();

            const updatedOrder = await OrderModel.findByIdAndUpdate(
                orderId,
                { $set: updateQuery },
                { new: true, runValidators: true }
            ).populate('items.productId', 'name price').lean();

            if (!updatedOrder) {
                throw new Error('Order not found');
            }

            return updatedOrder;
        } catch (error) {
            console.error('Error updating delivery info:', error);
            throw new Error(`Failed to update delivery information: ${error.message}`);
        }
    }

    /**
     * Update order status
     * @param {string} orderId - The order ID
     * @param {string} status - New status
     * @returns {Promise<Object>} Updated order
     */
    async updateOrderStatus(orderId, status) {
        try {
            const updatedOrder = await OrderModel.findByIdAndUpdate(
                orderId,
                { 
                    $set: { 
                        status: status,
                        updatedAt: new Date()
                    }
                },
                { new: true, runValidators: true }
            ).populate('items.productId', 'name price').lean();

            if (!updatedOrder) {
                throw new Error('Order not found');
            }

            return updatedOrder;
        } catch (error) {
            console.error('Error updating order status:', error);
            throw new Error(`Failed to update order status: ${error.message}`);
        }
    }

    /**
     * Update both status and delivery info in a single operation
     * @param {string} orderId - The order ID
     * @param {string} status - New status
     * @param {Object} deliveryInfo - Delivery information to update
     * @returns {Promise<Object>} Updated order
     */
    async updateOrderWithDeliveryInfo(orderId, status, deliveryInfo) {
        try {
            const updateQuery = {
                status: status,
                updatedAt: new Date()
            };
            
            // Build update query for nested deliveryInfo fields
            if (deliveryInfo.shipperId) {
                updateQuery['deliveryInfo.shipperId'] = deliveryInfo.shipperId;
            }
            if (deliveryInfo.shipperName) {
                updateQuery['deliveryInfo.shipperName'] = deliveryInfo.shipperName;
            }
            if (deliveryInfo.shipperPhone) {
                updateQuery['deliveryInfo.shipperPhone'] = deliveryInfo.shipperPhone;
            }
            if (deliveryInfo.hubId) {
                updateQuery['deliveryInfo.hubId'] = deliveryInfo.hubId;
            }

            const updatedOrder = await OrderModel.findByIdAndUpdate(
                orderId,
                { $set: updateQuery },
                { new: true, runValidators: true }
            ).populate('items.productId', 'name price').lean();

            if (!updatedOrder) {
                throw new Error('Order not found');
            }

            return updatedOrder;
        } catch (error) {
            console.error('Error updating order with delivery info:', error);
            throw new Error(`Failed to update order: ${error.message}`);
        }
    }
}
