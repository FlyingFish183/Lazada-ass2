import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import process from 'process';
import Customer from '../infrastructure/models/customerSchema.js';
import Seller from '../infrastructure/models/sellerSchema.js';
import Shipper from '../infrastructure/models/shipperSchema.js';

export class AuthService {
    // Registration methods for each role
    static async registerCustomer(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone } = userData;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create customer
        const customer = new Customer({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone
        });
        
        const savedCustomer = await customer.save();
        const token = this._generateToken(savedCustomer);
        
        return {
            user: this._sanitizeUserData(savedCustomer),
            token
        };
    }
    
    static async registerSeller(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone } = userData;
        // Support both payload shapes: direct fields or nested businessInfo
        const bussinessName = userData.bussinessName || userData.businessName || userData?.businessInfo?.businessName;
        const businessDescription = userData.businessDescription || userData?.businessInfo?.businessDescription || userData?.businessInfo?.description;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create seller
        const seller = new Seller({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone,
            // Schema requires these fields
            bussinessName,
            businessDescription
        });
        
        const savedSeller = await seller.save();
        const token = this._generateToken(savedSeller);
        
        return {
            user: this._sanitizeUserData(savedSeller),
            token
        };
    }
    
    static async registerShipper(userData) {
        const { username, email, password, fullname, dateOfBirth, image, address, phone, hub } = userData;
        
        // Check if user already exists
        await this._checkUserExists(username, email);
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create shipper
        const shipper = new Shipper({
            username,
            email,
            password: hashedPassword,
            fullname,
            dateOfBirth,
            image,
            address,
            phone,
            hub
        });
        
        const savedShipper = await shipper.save();
        const token = this._generateToken(savedShipper);
        
        return {
            user: this._sanitizeUserData(savedShipper),
            token
        };
    }
    
    // Login method
    static async loginUser(loginIdentifier, password) {
        // Try to find user in all three collections
        let user = await Customer.findOne({
            $or: [{ email: loginIdentifier }, { username: loginIdentifier }]
        });
        
        if (!user) {
            user = await Seller.findOne({
                $or: [{ email: loginIdentifier }, { username: loginIdentifier }]
            });
        }
        
        if (!user) {
            user = await Shipper.findOne({
                $or: [{ email: loginIdentifier }, { username: loginIdentifier }]
            });
        }
        
        if (!user) {
            throw new Error('Invalid credentials');
        }
        
        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            // Increment login attempts
            user.loginAttempts += 1;
            await user.save();
            throw new Error('Invalid credentials');
        }
        
        // Update last login and reset login attempts
        user.lastLogin = new Date();
        user.loginAttempts = 0;
        await user.save();
        
        const token = this._generateToken(user);
        
        return {
            user: this._sanitizeUserData(user),
            token
        };
    }
    
    // Private helper methods
    static async _checkUserExists(username, email) {
        // Check in all three collections
        const existingCustomer = await Customer.findOne({
            $or: [{ email }, { username }]
        });
        
        const existingSeller = await Seller.findOne({
            $or: [{ email }, { username }]
        });
        
        const existingShipper = await Shipper.findOne({
            $or: [{ email }, { username }]
        });
        
        if (existingCustomer || existingSeller || existingShipper) {
            throw new Error('Email or username already exists');
        }
    }
    
    static _generateToken(user) {
        return jwt.sign(
            { 
                userId: user._id, 
                role: user.role,
                username: user.username 
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );
    }
    
    static _sanitizeUserData(user) {
        const userObj = user.toObject();
        delete userObj.password;
        delete userObj.loginAttempts;
        delete userObj.lockUntil;
        return userObj;
    }
}

export default AuthService;
