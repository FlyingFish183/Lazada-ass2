// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

export class ShipperOrder {
    constructor(orderId, customerId, items, shippingAddress, totalAmount, status = 'PENDING', hubId = null, shipperId = null) {
        this.orderId = orderId;
        this.customerId = customerId;
        this.items = items;
        this.shippingAddress = shippingAddress;
        this.totalAmount = totalAmount;
        this.status = status;
        this.hubId = hubId;
        this.shipperId = shipperId;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    // Accept order for shipping (PENDING -> SHIPPED)
    acceptOrder(shipperId) {
        if (this.status !== 'PENDING') {
            throw new Error(`Cannot accept order with status: ${this.status}`);
        }
        
        this.status = 'SHIPPED';
        this.shipperId = shipperId;
        this.updatedAt = new Date();
    }

    // Mark order as delivered
    markAsDelivered() {
        if (this.status !== 'SHIPPED') {
            throw new Error(`Cannot mark order as delivered. Current status: ${this.status}`);
        }
        
        this.status = 'DELIVERED';
        this.updatedAt = new Date();
    }

    // Cancel order (for failed delivery)
    cancelOrder(reason = 'Failed delivery') {
        if (this.status === 'DELIVERED') {
            throw new Error('Cannot cancel a delivered order');
        }
        
        this.status = 'CANCELLED';
        this.cancelReason = reason;
        this.updatedAt = new Date();
    }

    // Check if order can be accepted by shipper
    canBeAccepted() {
        return this.status === 'PENDING';
    }

    // Check if order can be updated by shipper
    canBeUpdatedByShipper(shipperId) {
        return this.shipperId === shipperId && (this.status === 'SHIPPED' || this.status === 'PENDING');
    }
}
