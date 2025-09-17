// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { HubApplicationService } from '../application/HubApplicationService.js';
import { HubDomainService } from '../domain/services/HubDomainService.js';
import { MongoHubRepository } from './repositories/MongoHubRepository.js';
import { OrderEventConsumer } from './messaging/OrderEventConsumer.js';
import { messageBroker } from '../../platform-commons/messaging/MessageBroker.js';

export class HubOperationsBootstrap {
    constructor() {
        this.hubRepository = new MongoHubRepository();
        this.hubDomainService = new HubDomainService(this.hubRepository);
        this.hubApplicationService = new HubApplicationService(this.hubDomainService);
        this.orderEventConsumer = new OrderEventConsumer(this.hubApplicationService);
    }

    async initialize() {
        try {
            console.log('🚀 Initializing Hub Operations context...');
            
            // Connect to message broker
            await messageBroker.connect();
            
            // Initialize order event consumer
            await this.orderEventConsumer.initialize();
            
            // Start consuming order events
            await this.orderEventConsumer.startConsuming();
            
            console.log('✅ Hub Operations context initialized successfully');
        } catch (error) {
            console.error('❌ Failed to initialize Hub Operations context:', error);
            throw error;
        }
    }

    getHubApplicationService() {
        return this.hubApplicationService;
    }
}

export const hubOperationsBootstrap = new HubOperationsBootstrap();
