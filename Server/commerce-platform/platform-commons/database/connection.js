/* eslint-env node */
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ debug: true });

async function runMigrationsOnce() {
    try {
        const col = mongoose.connection.db.collection('products');
        const indexes = await col.indexes();
        const legacy = indexes.find(i => i.name === 'productID_1');
        if (legacy) {
            console.warn('⚙️ Dropping legacy index products.productID_1 to align with current schema...');
            try {
                await col.dropIndex('productID_1');
                console.log('✅ Dropped legacy index products.productID_1');
            } catch (e) {
                // If concurrent or already dropped
                if (e?.codeName !== 'IndexNotFound') {
                    console.warn('⚠️ Could not drop legacy index productID_1:', e.message || e);
                }
            }
        }
    } catch (e) {
        console.warn('⚠️ Migration step skipped or failed:', e.message || e);
    }
}

class DatabaseConnection {
    constructor() {
        this.connection = null;
    }

    async connect() {
        try {
            if (this.connection) {
                return this.connection;
            }

            const options = {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 10000,
                socketTimeoutMS: 45000,
            };

            console.log('Attempting to connect to MongoDB with URI:', process.env.MONGODB_URI ? process.env.MONGODB_URI.replace(/:([^@]+)@/, ':****@') : 'MONGODB_URI missing');
            mongoose.set('debug', true); // Enable Mongoose debug logging
            this.connection = await mongoose.connect(process.env.MONGODB_URI, options);
            console.log('✅ MongoDB connected successfully');

            // One-time lightweight migration to fix legacy indexes
            await runMigrationsOnce();

            mongoose.connection.on('error', (err) => {
                console.error('❌ MongoDB connection error:', err);
            });

            mongoose.connection.on('disconnected', () => {
                console.log('⚠️ MongoDB disconnected');
            });

            process.on('SIGINT', async () => {
                await this.disconnect();
                process.exit(0);
            });

            return this.connection;
        } catch (error) {
            console.error('❌ MongoDB connection failed:', error);
            throw error;
        }
    }

    async disconnect() {
        try {
            if (this.connection) {
                await mongoose.connection.close();
                this.connection = null;
                console.log('✅ MongoDB disconnected successfully');
            }
        } catch (error) {
            console.error('❌ Error disconnecting from MongoDB:', error);
        }
    }

    isConnected() {
        return mongoose.connection.readyState === 1;
    }
}

export const dbConnection = new DatabaseConnection();
export const connectDB = () => dbConnection.connect();
export const disconnectDB = () => dbConnection.disconnect();
export default dbConnection;