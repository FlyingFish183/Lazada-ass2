// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import HubGateway from '../../domain/gateways/HubGateway.js';

const HUB_OPERATIONS_BASE_URL = process.env.HUB_OPERATIONS_URL || 'http://localhost:5000/hubs';

export default class HubGatewayImpl extends HubGateway {
    /**
     * @override
     */
    async addShipperToHub(hubId, shipperId) {
        try {
            const response = await fetch(`${HUB_OPERATIONS_BASE_URL}/${hubId}/shippers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ shipperId }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to add shipper to hub');
            }

            console.log(`Shipper ${shipperId} added to hub ${hubId} successfully.`);
        } catch (error) {
            console.error('Error in HubGatewayImpl:', error);
            throw error;
        }
    }
}
