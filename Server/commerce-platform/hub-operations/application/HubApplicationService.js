// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

export class HubApplicationService {
    constructor(hubDomainService) {
        this.hubDomainService = hubDomainService;
    }

    async createHub(district) {
        try {
            return await this.hubDomainService.createHub(district);
        } catch (error) {
            throw new Error(`Failed to create hub: ${error.message}`);
        }
    }

    async updateHub(hubId, updates) {
        try {
            return await this.hubDomainService.updateHub(hubId, updates);
        } catch (error) {
            throw new Error(`Failed to update hub: ${error.message}`);
        }
    }

    async deleteHub(hubId) {
        try {
            return await this.hubDomainService.hubRepository.delete(hubId);
        } catch (error) {
            throw new Error(`Failed to delete hub: ${error.message}`);
        }
    }

    async getHub(hubId) {
        try {
            return await this.hubDomainService.hubRepository.findById(hubId);
        } catch (error) {
            throw new Error(`Failed to get hub: ${error.message}`);
        }
    }

    async getAllHubs() {
        try {
            return await this.hubDomainService.hubRepository.findAll();
        } catch (error) {
            throw new Error(`Failed to get all hubs: ${error.message}`);
        }
    }

    async addShipperToHub(hubId, shipperId) {
        try {
            return await this.hubDomainService.addShipperToHub(hubId, shipperId);
        } catch (error) {
            throw new Error(`Failed to add shipper to hub: ${error.message}`);
        }
    }

    async removeShipperFromHub(hubId, shipperId) {
        try {
            return await this.hubDomainService.removeShipperFromHub(hubId, shipperId);
        } catch (error) {
            throw new Error(`Failed to remove shipper from hub: ${error.message}`);
        }
    }

    async allocateOrderToHub(orderId, orderDistrict) {
        try {
            return await this.hubDomainService.allocateOrderToHub(orderId, orderDistrict);
        } catch (error) {
            throw new Error(`Failed to allocate order to hub: ${error.message}`);
        }
    }
}
