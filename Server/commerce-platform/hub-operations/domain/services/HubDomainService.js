// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { Hub } from '../aggregates/Hub.js';

export class HubDomainService {
    constructor(hubRepository) {
        this.hubRepository = hubRepository;
    }

    async createHub(district) {
        if (!district || district.trim() === '') {
            throw new Error('District is required');
        }

        // Check if hub already exists for this district
        const existingHub = await this.hubRepository.findByDistrict(district);
        if (existingHub) {
            throw new Error(`Hub already exists for district: ${district}`);
        }

        const hub = new Hub(null, district);
        return await this.hubRepository.save(hub);
    }

    async updateHub(hubId, updates) {
        const hub = await this.hubRepository.findById(hubId);
        if (!hub) {
            throw new Error('Hub not found');
        }

        if (updates.district) {
            hub.updateDistrict(updates.district);
        }

        return await this.hubRepository.save(hub);
    }

    async addShipperToHub(hubId, shipperId) {
        const hub = await this.hubRepository.findById(hubId);
        if (!hub) {
            throw new Error('Hub not found');
        }

        hub.addShipper(shipperId);
        return await this.hubRepository.save(hub);
    }

    async removeShipperFromHub(hubId, shipperId) {
        const hub = await this.hubRepository.findById(hubId);
        if (!hub) {
            throw new Error('Hub not found');
        }

        hub.removeShipper(shipperId);
        return await this.hubRepository.save(hub);
    }

    async allocateOrderToHub(orderId, orderDistrict) {
        const hub = await this.hubRepository.findByDistrict(orderDistrict);
        if (!hub) {
            throw new Error(`No hub found for district: ${orderDistrict}`);
        }

        hub.addOrder(orderId);
        return await this.hubRepository.save(hub);
    }

    async removeOrderFromHub(orderId, orderDistrict) {
        const hub = await this.hubRepository.findByDistrict(orderDistrict);
        if (!hub) {
            throw new Error(`No hub found for district: ${orderDistrict}`);
        }

        hub.removeOrder(orderId);
        return await this.hubRepository.save(hub);
    }
}
