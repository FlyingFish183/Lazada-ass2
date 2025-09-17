// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import process from 'process';
import { CustomerRepository } from '../infrastructure/reposistories/customerReposistory.js';
import { SellerRepository } from '../infrastructure/reposistories/sellerReposistory.js';
import { ShipperRepository } from '../infrastructure/reposistories/shipperRepostiory.js';
import HubGatewayImpl from '../infrastructure/gateways/HubGatewayImpl.js';

export class AuthService {
    static customerRepo = new CustomerRepository();
    static sellerRepo = new SellerRepository();
    static shipperRepo = new ShipperRepository();
    static hubGateway = new HubGatewayImpl();
    // Registration methods for each role
    static async registerCustomer(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone } = userData;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create customer via repository
        const savedCustomer = await this.customerRepo.create({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone,
            role: 'customer',
        });
        const token = this._generateToken(savedCustomer);
        
        return {
            user: this._sanitizeUserData(savedCustomer),
            token
        };
    }
    
    static async registerSeller(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone } = userData;
        // Support both payload shapes: direct fields or nested businessInfo
        const businessName = userData.businessName || userData?.businessInfo?.businessName;
        const businessDescription = userData.businessDescription || userData?.businessInfo?.businessDescription || userData?.businessInfo?.description;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create seller via repository
        const savedSeller = await this.sellerRepo.create({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone,
            role: 'seller',
            // Schema requires these fields
            businessName,
            businessDescription,
        });
        const token = this._generateToken(savedSeller);
        
        return {
            user: this._sanitizeUserData(savedSeller),
            token
        };
    }
    
    static async registerShipper(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone, hub, vehicleInfo } = userData;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create shipper via repository
        const savedShipper = await this.shipperRepo.create({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone,
            hub, // The hub ID the shipper is assigned to
            vehicleInfo, // Include vehicle information
            role: 'shipper',
        });

        // Add shipper to the hub via the gateway
        if (savedShipper && hub) {
            try {
                await this.hubGateway.addShipperToHub(hub, savedShipper.userID);
            } catch (gatewayError) {
                // Log the error but don't fail the registration, as the user is already created
                console.error(`Failed to add shipper ${savedShipper.userID} to hub ${hub}:`, gatewayError);
            }
        }

        const token = this._generateToken(savedShipper);
        
        return {
            user: this._sanitizeUserData(savedShipper),
            token
        };
    }
    
    // Login method
    static async loginUser(loginIdentifier, password) {
        // Try to find user via repositories for all roles
        let user = await this._findUserByLoginIdentifier(loginIdentifier);
        
        if (!user) {
            throw new Error('Invalid credentials');
        }
        
        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }
        
        // Update lastLogin for sellers and shippers
        if (user.role === 'seller') {
            await this.sellerRepo.updateLastLogin(user.userID || user._id);
        } else if (user.role === 'shipper') {
            await this.shipperRepo.updateLastLogin(user.userID || user._id);
        }
        
        const token = this._generateToken(user);
        
        return {
            user: this._sanitizeUserData(user),
            token,
            userId: user.userID || user._id
        };
    }
    
    // Private helper methods
    static async _checkUserExists(username, email) {
        const [cByEmail, cByUser, sByEmail, sByUser, shByEmail, shByUser] = await Promise.all([
            this.customerRepo.findByEmail(email),
            this.customerRepo.findByUsername(username),
            this.sellerRepo.findByEmail(email),
            this.sellerRepo.findByUsername(username),
            this.shipperRepo.findByEmail(email),
            this.shipperRepo.findByUsername(username),
        ]);

        // Check for existing username
        if (cByUser || sByUser || shByUser) {
            const error = new Error('Username already exists');
            error.field = 'username';
            error.code = 'USERNAME_EXISTS';
            throw error;
        }

        // Check for existing email
        if (cByEmail || sByEmail || shByEmail) {
            const error = new Error('Email already registered');
            error.field = 'email';
            error.code = 'EMAIL_EXISTS';
            throw error;
        }
    }

    static async _findUserByLoginIdentifier(loginIdentifier) {
        // Try username first then email for each role
        const [
            cByUser, cByEmail,
            sByUser, sByEmail,
            shByUser, shByEmail
        ] = await Promise.all([
            this.customerRepo.findByUsername(loginIdentifier),
            this.customerRepo.findByEmail(loginIdentifier),
            this.sellerRepo.findByUsername(loginIdentifier),
            this.sellerRepo.findByEmail(loginIdentifier),
            this.shipperRepo.findByUsername(loginIdentifier),
            this.shipperRepo.findByEmail(loginIdentifier),
        ]);
        return cByUser || cByEmail || sByUser || sByEmail || shByUser || shByEmail || null;
    }
    
    static _generateToken(user) {
        return jwt.sign(
            { 
                userId: user.userID || user._id, 
                role: user.role,
                username: user.username 
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );
    }
    
    static _sanitizeUserData(user) {
        // Accept both Mongoose docs and domain entities
        const src = typeof user.toObject === 'function' ? user.toObject() : { ...user };
        delete src.password;
        delete src.loginAttempts;
        delete src.lockUntil;
        return src;
    }
}

export default AuthService;
