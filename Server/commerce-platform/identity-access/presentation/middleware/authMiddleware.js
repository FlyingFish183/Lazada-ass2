// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// middleware/authMiddleware.js
import { AuthDomainService } from "../../domain/service/authDomainService.js";
import { body } from "express-validator";

export class AuthMiddleware {
    // Helper to ensure authentication
    static ensureAuthenticated(req, res) {
        if (!req.user) {
            res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
            return false;
        }
        return true;
    }

    // Basic authentication middleware
    static authenticate(req, res, next) {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({
                    success: false,
                    error: 'Access token is required'
                });
            }

            const token = authHeader.substring(7); // Remove 'Bearer ' prefix
            const payload = AuthDomainService.verifyToken(token);

            // Attach user info to request
            req.user = payload;
            next();
        } catch (error) {
            return res.status(401).json({
                success: false,
                error: 'Invalid or expired token'
            });
        }
    }

    // Role-based authorization middleware
    static requireRole(requiredRole) {
        return (req, res, next) => {
            if (!AuthMiddleware.ensureAuthenticated(req, res)) return;

            if (!AuthDomainService.hasRole(req.user, requiredRole)) {
                return res.status(403).json({
                    success: false,
                    error: `Access denied. ${requiredRole} role required`
                });
            }

            next();
        };
    }

    // Multiple roles authorization
    static requireAnyRole(roles) {
        return (req, res, next) => {
            if (!AuthMiddleware.ensureAuthenticated(req, res)) return;

            if (!AuthDomainService.hasAnyRole(req.user, roles)) {
                return res.status(403).json({
                    success: false,
                    error: `Access denied. One of these roles required: ${roles.join(', ')}`
                });
            }

            next();
        };
    }


    // Verification status middleware
    static requireVerification(req, res, next) {
        if (!AuthMiddleware.ensureAuthenticated(req, res)) return;

        if (!AuthDomainService.isVerified(req.user)) {
            return res.status(403).json({
                success: false,
                error: 'Access denied. Account verification required'
            });
        }

        next();
    }
}

// Validation middlewares
export const customerRegistrationValidation = [
    body('email').isEmail().normalizeEmail(),
    body('username').isLength({ min: 3, max: 20 }).trim(),
    body('password').isLength({ min: 6 }),
    body('fullname').optional().isLength({ min: 1, max: 100 }).trim(),
    body('phone').optional().isLength({ min: 10, max: 15 }),
    body('address').optional().isObject(),
    body('address.street').optional().isLength({ min: 1, max: 100 }),
    body('address.district').optional().isLength({ min: 1, max: 50 }),
    body('address.city').optional().isLength({ min: 1, max: 50 }),
    body('address.country').optional().isLength({ min: 1, max: 50 }),
    body('dateOfBirth').optional().isISO8601(),
    body('image').optional().isURL()
];

export const sellerRegistrationValidation = [
    body('email').isEmail().normalizeEmail(),
    body('username').isLength({ min: 3, max: 20 }).trim(),
    body('password').isLength({ min: 6 }),
    body('name').isLength({ min: 1, max: 100 }).trim(),
    body('phone').optional().isLength({ min: 10, max: 15 }),
    body('address').optional().isObject(),
    body('address.street').optional().isLength({ min: 1, max: 100 }),
    body('address.district').optional().isLength({ min: 1, max: 50 }),
    body('address.city').optional().isLength({ min: 1, max: 50 }),
    body('address.country').optional().isLength({ min: 1, max: 50 }),
    body('dateOfBirth').optional().isISO8601(),
    body('image').optional().isURL(),
    body('businessName').isLength({ min: 1, max: 100 }).trim(),
    body('businessDescription').isLength({ min: 1, max: 500 }).trim()
];

export const shipperRegistrationValidation = [
    body('email').isEmail().normalizeEmail(),
    body('username').isLength({ min: 3, max: 20 }).trim(),
    body('password').isLength({ min: 6 }),
    body('fullname').optional().isLength({ min: 1, max: 100 }).trim(),
    body('phone').optional().isLength({ min: 10, max: 15 }),
    body('address').optional().isObject(),
    body('address.street').optional().isLength({ min: 1, max: 100 }),
    body('address.district').optional().isLength({ min: 1, max: 50 }),
    body('address.city').optional().isLength({ min: 1, max: 50 }),
    body('address.country').optional().isLength({ min: 1, max: 50 }),
    body('dateOfBirth').optional().isISO8601(),
    body('image').optional().isURL(),
    body('hub').optional().isLength({ min: 1, max: 100 }),
    body('vehicleInfo').optional().isObject(),
    body('vehicleInfo.vehicleType').optional().isLength({ min: 1, max: 50 }),
    body('vehicleInfo.licensePlate').optional().isLength({ min: 1, max: 20 })
];


// Convenience exports for common role combinations
export const requireCustomer = AuthMiddleware.requireRole('customer');
export const requireSeller = AuthMiddleware.requireRole('seller');
export const requireShipper = AuthMiddleware.requireRole('shipper');

// Export the main authentication middleware
export const authenticateToken = AuthMiddleware.authenticate;
