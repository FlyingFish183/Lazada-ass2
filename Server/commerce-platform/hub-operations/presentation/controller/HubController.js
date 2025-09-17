// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

export class HubController {
    constructor(hubApplicationService) {
        this.hubApplicationService = hubApplicationService;
    }

    async createHub(req, res) {
        try {
            const { district } = req.body;
            
            if (!district) {
                return res.status(400).json({
                    success: false,
                    error: 'District is required'
                });
            }

            const hub = await this.hubApplicationService.createHub(district);
            
            res.status(201).json({
                success: true,
                data: hub.toJSON(),
                message: 'Hub created successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async updateHub(req, res) {
        try {
            const { hubId } = req.params;
            const updates = req.body;

            const hub = await this.hubApplicationService.updateHub(hubId, updates);
            
            res.json({
                success: true,
                data: hub.toJSON(),
                message: 'Hub updated successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async deleteHub(req, res) {
        try {
            const { hubId } = req.params;
            
            const deleted = await this.hubApplicationService.deleteHub(hubId);
            
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    error: 'Hub not found'
                });
            }

            res.json({
                success: true,
                message: 'Hub deleted successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async getHub(req, res) {
        try {
            const { hubId } = req.params;
            
            const hub = await this.hubApplicationService.getHub(hubId);
            
            if (!hub) {
                return res.status(404).json({
                    success: false,
                    error: 'Hub not found'
                });
            }

            res.json({
                success: true,
                data: hub.toJSON()
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async getAllHubs(req, res) {
        try {
            const hubs = await this.hubApplicationService.getAllHubs();
            
            res.json({
                success: true,
                data: hubs.map(hub => hub.toJSON()),
                count: hubs.length
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async addShipperToHub(req, res) {
        try {
            const { hubId } = req.params;
            const { shipperId } = req.body;

            if (!shipperId) {
                return res.status(400).json({
                    success: false,
                    error: 'Shipper ID is required'
                });
            }

            const hub = await this.hubApplicationService.addShipperToHub(hubId, shipperId);
            
            res.json({
                success: true,
                data: hub.toJSON(),
                message: 'Shipper added to hub successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    async removeShipperFromHub(req, res) {
        try {
            const { hubId, shipperId } = req.params;

            const hub = await this.hubApplicationService.removeShipperFromHub(hubId, shipperId);
            
            res.json({
                success: true,
                data: hub.toJSON(),
                message: 'Shipper removed from hub successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
}
