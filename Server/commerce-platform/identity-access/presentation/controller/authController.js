// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// controllers/authController.js
import AuthService from "../../application/authService.js";
import ProfileService from "../../application/profileService.js";
import { body, validationResult } from "express-validator";

export class AuthController {
    // Generic registration endpoint (deprecated - use role-specific endpoints)
    static async register(req, res) {
        res.status(400).json({
            success: false,
            error: "Use role-specific registration endpoints: /register/customer, /register/seller, or /register/shipper"
        });
    }

    // Login endpoint
    static async login(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ 
                    error: "Validation failed", 
                    details: errors.array() 
                });
            }

            const { loginIdentifier, username, password } = req.body;
            const identifier = loginIdentifier || username;
            const result = await AuthService.loginUser(identifier, password);

            res.json({
                success: true,
                message: "Login successful",
                data: result
            });
        } catch (error) {
            res.status(401).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    // Token refresh endpoint
    static async refreshToken(req, res) {
        try {
            const { token } = req.body;
            if (!token) {
                return res.status(400).json({ 
                    success: false,
                    error: "Token is required" 
                });
            }

            const newToken = await AuthService.refreshToken(token);

            res.json({
                success: true,
                message: "Token refreshed successfully",
                data: { token: newToken }
            });
        } catch (error) {
            res.status(401).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    // Get user profile 
    static async getProfile(req, res) {
        try {
            const userId = req.user.userId;
            const role = req.user.role;
            const userProfile = await ProfileService.getUserProfile(userId, role);

            res.json({
                success: true,
                data: userProfile
            });
        } catch (error) {
            res.status(404).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    // Update user profile
    static async updateProfile(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ 
                    error: "Validation failed", 
                    details: errors.array() 
                });
            }

            const userId = req.user.userId;
            const role = req.user.role;
            const profileData = req.body;
            
            const updatedProfile = await ProfileService.updateUserProfile(userId, role, profileData);

            res.json({
                success: true,
                message: "Profile updated successfully",
                data: updatedProfile
            });
        } catch (error) {
            res.status(400).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    // Change password
    static async changePassword(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ 
                    error: "Validation failed", 
                    details: errors.array() 
                });
            }

            const userId = req.user.userId;
            const role = req.user.role;
            const { currentPassword, newPassword } = req.body;
            
            const result = await ProfileService.changePassword(userId, role, currentPassword, newPassword);

            res.json({
                success: true,
                message: result.message
            });
        } catch (error) {
            res.status(400).json({ 
                success: false,
                error: error.message 
            });
        }
    }


    // Role-specific registration controllers
    static async registerCustomer(req, res) {
        try {
            const result = await AuthService.registerCustomer(req.body);
            res.status(201).json({
                success: true,
                message: "Customer registered successfully",
                data: result
            });
        } catch (error) {
            const statusCode = error.code === 'USERNAME_EXISTS' || error.code === 'EMAIL_EXISTS' ? 409 : 400;
            res.status(statusCode).json({
                success: false,
                error: error.message,
                field: error.field,
                code: error.code
            });
        }
    }

    static async registerSeller(req, res) {
        try {
            const result = await AuthService.registerSeller(req.body);
            res.status(201).json({
                success: true,
                message: "Seller registered successfully",
                data: result
            });
        } catch (error) {
            const statusCode = error.code === 'USERNAME_EXISTS' || error.code === 'EMAIL_EXISTS' ? 409 : 400;
            res.status(statusCode).json({
                success: false,
                error: error.message,
                field: error.field,
                code: error.code
            });
        }
    }

    static async registerShipper(req, res) {
        try {
            const result = await AuthService.registerShipper(req.body);
            res.status(201).json({
                success: true,
                message: "Shipper registered successfully",
                data: result
            });
        } catch (error) {
            const statusCode = error.code === 'USERNAME_EXISTS' || error.code === 'EMAIL_EXISTS' ? 409 : 400;
            res.status(statusCode).json({
                success: false,
                error: error.message,
                field: error.field,
                code: error.code
            });
        }
    }

    // Role-specific info endpoints
    static async getCustomerInfo(req, res) {
        try {
            const userId = req.user.userId;
            const userProfile = await ProfileService.getUserProfile(userId, 'customer');

            res.json({
                success: true,
                data: userProfile
            });
        } catch (error) {
            res.status(404).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    static async getSellerInfo(req, res) {
        try {
            const userId = req.user.userId;
            const userRole = req.user.role;
            
            console.log('getSellerInfo - userId from token:', userId);
            console.log('getSellerInfo - role from token:', userRole);
            
            // Verify the user is actually a seller
            if (userRole !== 'seller') {
                return res.status(403).json({
                    success: false,
                    error: 'Access denied. User is not a seller.'
                });
            }
            
            const userProfile = await ProfileService.getUserProfile(userId, 'seller');

            res.json({
                success: true,
                data: userProfile
            });
        } catch (error) {
            console.error('getSellerInfo error:', error);
            res.status(404).json({ 
                success: false,
                error: error.message 
            });
        }
    }

    static async getShipperInfo(req, res) {
        try {
            const userId = req.user.userId;
            const userRole = req.user.role;
            
            console.log('getShipperInfo - userId from token:', userId);
            console.log('getShipperInfo - role from token:', userRole);
            
            // Verify the user is actually a shipper
            if (userRole !== 'shipper') {
                return res.status(403).json({
                    success: false,
                    error: 'Access denied. User is not a shipper.'
                });
            }
            
            const userProfile = await ProfileService.getUserProfile(userId, 'shipper');

            res.json({
                success: true,
                data: userProfile
            });
        } catch (error) {
            console.error('getShipperInfo error:', error);
            res.status(404).json({ 
                success: false,
                error: error.message 
            });
        }
    }
}


// Legacy export for backward compatibility
export const loginController = AuthController.login;