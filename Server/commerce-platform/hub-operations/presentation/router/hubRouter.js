// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import express from 'express';
import { HubController } from '../controller/HubController.js';
import { HubApplicationService } from '../../application/HubApplicationService.js';
import { HubDomainService } from '../../domain/services/HubDomainService.js';
import { MongoHubRepository } from '../../infrastructure/repositories/MongoHubRepository.js';

const router = express.Router();

// Initialize dependencies
const hubRepository = new MongoHubRepository();
const hubDomainService = new HubDomainService(hubRepository);
const hubApplicationService = new HubApplicationService(hubDomainService);
const hubController = new HubController(hubApplicationService);

// Hub CRUD routes
router.post('/', (req, res) => hubController.createHub(req, res));
router.get('/', (req, res) => hubController.getAllHubs(req, res));
router.get('/:hubId', (req, res) => hubController.getHub(req, res));
router.put('/:hubId', (req, res) => hubController.updateHub(req, res));
router.delete('/:hubId', (req, res) => hubController.deleteHub(req, res));

// Shipper management routes
router.post('/:hubId/shippers', (req, res) => hubController.addShipperToHub(req, res));
router.delete('/:hubId/shippers/:shipperId', (req, res) => hubController.removeShipperFromHub(req, res));

// Health check
router.get('/_ping', (req, res) => {
    res.json({ ok: true, service: 'hub-operations' });
});

export default router;
