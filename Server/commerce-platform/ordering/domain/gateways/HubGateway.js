// ordering/domain/gateways/HubGateway.js
export default class HubGateway {
    async allocateOrderToHub(orderId, orderDistrict) {
        throw new Error('Method must be implemented');
    }

    async verifyHubExistsForDistrict(district) {
        throw new Error('Method must be implemented');
    }
}
