/**
 * Gateway interface for order operations in shipper-operations context
 */
export default class OrderGateway {
    /**
     * Update delivery information for an order
     * @param {string} orderId - The order ID
     * @param {Object} deliveryInfo - Delivery information to update
     * @param {string} deliveryInfo.shipperId - Shipper ID
     * @param {string} deliveryInfo.shipperName - Shipper full name
     * @param {string} deliveryInfo.shipperPhone - Shipper phone number
     * @param {string} deliveryInfo.hubId - Hub ID (optional)
     * @returns {Promise<Object>} Updated order
     */
    async updateDeliveryInfo(orderId, deliveryInfo) {
        throw new Error('Method must be implemented by subclass');
    }

    /**
     * Update order status
     * @param {string} orderId - The order ID
     * @param {string} status - New status
     * @returns {Promise<Object>} Updated order
     */
    async updateOrderStatus(orderId, status) {
        throw new Error('Method must be implemented by subclass');
    }
}
