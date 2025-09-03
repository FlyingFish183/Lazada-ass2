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
import orderRouter from './ordering/presentation/router/orderRouter.js';
import orderRouter from './customer-experience/presentation/router/orderRouter.js';
dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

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
app.use('/updateprofile', profileRouter);
app.use('/seller', productSellerRouter);
app.use('/catalog', catalogRouter);
app.use('/customer/cart', cartRouter);
app.use('/customer/orders', orderRouter);
app.use('/orders', orderRouter);

// remove the duplicate mount with console.log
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
        console.log('🚀 Application initialized successfully');
    } catch (error) {
        console.error('❌ Failed to initialize application:', error);
        process.exit(1);
    }
};

export { app, initializeApp };