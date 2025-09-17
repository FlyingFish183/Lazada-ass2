// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// app.js
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { dbConnection } from './platform-commons/database/connection.js';
import authRouter from './identity-access/presentation/router/authRouter.js';
import profileRouter from './identity-access/presentation/router/profileRouter.js';
import productSellerRouter from './seller-operations/presentation/router/productSellerRouter.js';
import catalogRouter from './catalog/presentation/router/catalogRouter.js';
import cartRouter from './customer-experience/presentation/router/cartRouter.js';
import hubRouter from './hub-operations/presentation/router/hubRouter.js';
import createOrderRouter from './ordering/presentation/router/orderRouter.js';
import shipperOrderRouter from './shipper-operations/presentation/router/shipperOrderRouter.js';
import { HubApplicationService } from './hub-operations/application/HubApplicationService.js';
import { HubDomainService } from './hub-operations/domain/services/HubDomainService.js';
import { MongoHubRepository } from './hub-operations/infrastructure/repositories/MongoHubRepository.js';

dotenv.config();

const app = express();

// Initialize hub-operations dependencies
const hubRepository = new MongoHubRepository();
const hubDomainService = new HubDomainService(hubRepository);
const hubApplicationService = new HubApplicationService(hubDomainService);

// Create ordering router with hub dependency injection
const orderRouter = createOrderRouter(hubApplicationService);

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5174',
    credentials: true
}));

app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'E-commerce API is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// API Routes
app.use('/auth', authRouter);
app.use('/profile', profileRouter);
app.use('/seller', productSellerRouter);
app.use('/catalog', catalogRouter);
app.use('/customer/cart', cartRouter);
app.use('/orders', orderRouter);
app.use('/hubs', hubRouter);
app.use('/shipper', shipperOrderRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    
    res.status(err.status || 500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' 
            ? 'Internal server error' 
            : err.message,
        ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
    });
});

// Initialize database connection
const initializeApp = async () => {
    try {
        await dbConnection.connect();
        console.log('Application initialized successfully');
        console.log('Gateway-based order-hub allocation enabled');
    } catch (error) {
        console.error('Failed to initialize application:', error);
        process.exit(1);
    }
};

export { app, initializeApp };