// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/infrastructure/gateways/HubGatewayImpl.js
import HubGateway from '../../domain/gateways/HubGateway.js';

export default class HubGatewayImpl extends HubGateway {
    constructor(hubApplicationService) {
        super();
        this.hubApplicationService = hubApplicationService;
    }

    async verifyHubExistsForDistrict(district) {
        try {
            const hubs = await this.hubApplicationService.getAllHubs();
            const hubExists = hubs.some(hub => hub.district === district);
            
            if (!hubExists) {
                throw new Error(`No hub found for district: ${district}`);
            }
            
            return true;
        } catch (error) {
            throw new Error(`Hub verification failed: ${error.message}`);
        }
    }

    async allocateOrderToHub(orderId, orderDistrict) {
        try {
            console.log(`🏢 Allocating order ${orderId} to hub in district: ${orderDistrict}`);
            
            const result = await this.hubApplicationService.allocateOrderToHub(orderId, orderDistrict);
            
            console.log(`✅ Order ${orderId} successfully allocated to hub in district: ${orderDistrict}`);
            return result;
        } catch (error) {
            console.error(`❌ Failed to allocate order ${orderId} to hub in district ${orderDistrict}:`, error.message);
            // Don't throw error to prevent order creation failure
            // Just log the error and continue
        }
    }
}
