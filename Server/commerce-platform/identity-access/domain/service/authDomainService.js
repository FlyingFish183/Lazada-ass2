// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// domain/services/authDomainService.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class AuthDomainService {
    static async hashPassword(plainPassword) {
        const saltRounds = 12;
        return await bcrypt.hash(plainPassword, saltRounds);
    }

    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    static async verifyLogin(user, plainPassword) {
        // Check if account is locked
        if (user.isLocked) {
            throw new Error("Account is temporarily locked due to too many failed login attempts");
        }

        // Check if account is active
        if (!user.isActive) {
            throw new Error("Account is deactivated");
        }

        const isValid = await this.verifyPassword(plainPassword, user.passwordHash);
        if (!isValid) {
            throw new Error("Invalid credentials");
        }

        // Generate role-based JWT token
        return this.generateToken(user);
    }

    static generateToken(user) {
        const payload = {
            userId: user.id,
            email: user.email,
            username: user.username,
            role: user.role,
            profile: {
                // Include role-specific profile data in token
                ...(user.role === 'customer' && {
                    firstName: user.profile?.firstName,
                    lastName: user.profile?.lastName
                }),
                ...(user.role === 'seller' && {
                    businessName: user.profile?.businessName,
                    verificationStatus: user.profile?.verificationStatus
                }),
                ...(user.role === 'shipper' && {
                    firstName: user.profile?.firstName,
                    lastName: user.profile?.lastName,
                    verificationStatus: user.profile?.verificationStatus
                })
            }
        };

        // Different token expiration based on role
        const expirationTimes = {
            customer: "24h",    // Customers get longer sessions
            seller: "8h",       // Sellers get medium sessions
            shipper: "4h"       // Shippers get shorter sessions for security
        };

        return jwt.sign(
            payload,
            process.env.JWT_SECRET || process.env.SESSION_SECRET,
            { expiresIn: expirationTimes[user.role] || "1h" }
        );
    }

    static verifyToken(token) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET || process.env.SESSION_SECRET);
        } catch (error) {
            throw new Error("Invalid or expired token");
        }
    }

    static hasRole(userPayload, requiredRole) {
        return userPayload.role === requiredRole;
    }

    static hasAnyRole(userPayload, roles) {
        return roles.includes(userPayload.role);
    }


    // Business rules for role-based access
    static canManageProducts(userPayload) {
        return this.hasRole(userPayload, 'seller');
    }

    static canProcessOrders(userPayload) {
        return this.hasAnyRole(userPayload, ['seller', 'shipper']);
    }

    static canViewCustomerData(userPayload) {
        return this.hasAnyRole(userPayload, ['seller', 'shipper']);
    }

    static canManageShipping(userPayload) {
        return this.hasRole(userPayload, 'shipper');
    }

    static isVerified(userPayload) {
        if (userPayload.role === 'customer') {
            return true; // Customers don't need verification
        }
        return userPayload.profile?.verificationStatus === 'verified';
    }
}
