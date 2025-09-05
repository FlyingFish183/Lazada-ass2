/**
 * Interface for hub-related operations
 * @interface HubGateway
 */

export default class HubGateway {
    /**
     * Add a shipper to a hub
     * @param {string} hubId - The ID of the hub
     * @param {string} shipperId - The ID of the shipper to add
     * @returns {Promise<Object>} The updated hub
     */
    async addShipperToHub(hubId, shipperId) {
        throw new Error('Not implemented');
    }

    /**
     * Get hub by ID
     * @param {string} hubId - The ID of the hub
     * @returns {Promise<Object|null>} The hub or null if not found
     */
    async getHubById(hubId) {
        throw new Error('Not implemented');
    }
}
