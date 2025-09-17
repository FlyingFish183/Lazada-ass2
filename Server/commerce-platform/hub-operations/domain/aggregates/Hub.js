// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { ObjectId } from 'mongodb';

export class Hub {
    constructor(id, district, orderIds = [], shipperIds = []) {
        this.id = id || new ObjectId().toString(); // Generate ObjectId if not provided
        this.district = district;
        this.orderIds = orderIds;
        this.shipperIds = shipperIds;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    addOrder(orderId) {
        if (!this.orderIds.includes(orderId)) {
            this.orderIds.push(orderId);
            this.updatedAt = new Date();
        }
    }

    removeOrder(orderId) {
        const index = this.orderIds.indexOf(orderId);
        if (index > -1) {
            this.orderIds.splice(index, 1);
            this.updatedAt = new Date();
        }
    }

    addShipper(shipperId) {
        if (!this.shipperIds.includes(shipperId)) {
            this.shipperIds.push(shipperId);
            this.updatedAt = new Date();
        }
    }

    removeShipper(shipperId) {
        const index = this.shipperIds.indexOf(shipperId);
        if (index > -1) {
            this.shipperIds.splice(index, 1);
            this.updatedAt = new Date();
        }
    }

    updateDistrict(newDistrict) {
        this.district = newDistrict;
        this.updatedAt = new Date();
    }

    toJSON() {
        return {
            id: this.id,
            district: this.district,
            orderIds: this.orderIds,
            shipperIds: this.shipperIds,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}
