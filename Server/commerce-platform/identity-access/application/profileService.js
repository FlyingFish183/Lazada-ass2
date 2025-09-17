// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import bcrypt from 'bcrypt';
import Customer from '../infrastructure/models/customerSchema.js';
import Seller from '../infrastructure/models/sellerSchema.js';
import Shipper from '../infrastructure/models/shipperSchema.js';

export class ProfileService {
    // Get user profile by ID and role
    static async getUserProfile(userId, role) {
        let user;
        
        switch (role) {
            case 'customer':
                user = await Customer.findById(userId);
                break;
            case 'seller':
                user = await Seller.findById(userId);
                break;
            case 'shipper':
                user = await Shipper.findById(userId);
                break;
            default:
                throw new Error('Invalid role');
        }
        
        if (!user) {
            throw new Error('User not found');
        }
        
        return this._sanitizeUserData(user);
    }
    
    // Update profiles by role (split by your request)
    static async updateCustomerProfile(userId, updateData) {
        console.log('Backend received updateData:', JSON.stringify(updateData, null, 2));
        console.log('Backend address type:', typeof updateData.address);
        console.log('Backend address value:', updateData.address);
        
        const allowedFields = ['fullname', 'dateOfBirth', 'image', 'email', 'address', 'phone'];
        const filteredData = {};
        allowedFields.forEach(field => {
            if (updateData[field] !== undefined) filteredData[field] = updateData[field];
        });
        
        console.log('Filtered data before save:', JSON.stringify(filteredData, null, 2));
        
        if (Object.keys(filteredData).length === 0) throw new Error('No valid fields to update');
        const updated = await Customer.findByIdAndUpdate(userId, filteredData, { new: true, runValidators: true });
        if (!updated) throw new Error('User not found');
        return this._sanitizeUserData(updated);
    }

    static async updateSellerProfile(userId, updateData) {
        console.log('Backend updateSellerProfile called with:', { userId, updateData });
        
        const allowedFields = ['fullname', 'dateOfBirth', 'image', 'address', 'phone', 'businessDescription'];
        const inputData = { ...updateData };
        
        // Map businessDescription from businessInfo if present
        const mappedBusinessDescription = inputData.businessDescription ?? inputData?.businessInfo?.businessDescription ?? inputData?.businessInfo?.description;
        if (mappedBusinessDescription !== undefined) inputData.businessDescription = mappedBusinessDescription;
        
        // Forbid updating immutable businessName
        if (
            Object.prototype.hasOwnProperty.call(inputData, 'businessName') ||
            (inputData.businessInfo && Object.prototype.hasOwnProperty.call(inputData.businessInfo, 'businessName'))
        ) {
            throw new Error('businessName cannot be updated');
        }
        
        const filteredData = {};
        allowedFields.forEach(field => {
            if (inputData[field] !== undefined) filteredData[field] = inputData[field];
        });
        
        console.log('Backend filteredData for update:', filteredData);
        
        if (Object.keys(filteredData).length === 0) throw new Error('No valid fields to update');
        
        const updated = await Seller.findByIdAndUpdate(userId, filteredData, { new: true, runValidators: true });
        if (!updated) throw new Error('User not found');
        
        console.log('Backend update successful, returning:', updated);
        return this._sanitizeUserData(updated);
    }

    static async updateShipperProfile(userId, updateData) {
        console.log('updateShipperProfile called with:', { userId, updateData });
        
        const allowedFields = ['fullname', 'dateOfBirth', 'image', 'email', 'address', 'phone', 'vehicleInfo'];
        const inputData = { ...updateData };
        
        // Remove hub validation since we're not updating hub from frontend
        const filteredData = {};
        allowedFields.forEach(field => {
            if (inputData[field] !== undefined) filteredData[field] = inputData[field];
        });
        
        console.log('Filtered data for update:', filteredData);
        
        if (Object.keys(filteredData).length === 0) throw new Error('No valid fields to update');
        
        const updated = await Shipper.findByIdAndUpdate(userId, filteredData, { new: true, runValidators: true });
        if (!updated) throw new Error('User not found');
        
        console.log('Profile updated successfully');
        return this._sanitizeUserData(updated);
    }
    
    // Update customer password specifically
    static async updateCustomerPassword(userId, currentPassword, newPassword) {
        const user = await Customer.findById(userId);
        
        if (!user) {
            throw new Error('User not found');
        }
        
        // Verify current password
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }
        
        // Hash new password
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        
        // Update password
        user.password = hashedNewPassword;
        await user.save();
        
        return { message: 'Password updated successfully' };
    }

    // Update shipper password specifically
    static async updateShipperPassword(userId, currentPassword, newPassword) {
        const user = await Shipper.findById(userId);
        
        if (!user) {
            throw new Error('User not found');
        }
        
        // Verify current password
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }
        
        // Hash new password
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        
        // Update password
        user.password = hashedNewPassword;
        await user.save();
        
        return { message: 'Password updated successfully' };
    }

    // Update seller password specifically
    static async updateSellerPassword(userId, currentPassword, newPassword) {
        const user = await Seller.findById(userId);
        
        if (!user) {
            throw new Error('User not found');
        }
        
        // Verify current password
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }
        
        // Hash new password
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        
        // Update password
        user.password = hashedNewPassword;
        await user.save();
        
        return { message: 'Password updated successfully' };
    }
    
    // Change password
    static async changePassword(userId, role, currentPassword, newPassword) {
        let user;
        
        switch (role) {
            case 'customer':
                user = await Customer.findById(userId);
                break;
            case 'seller':
                user = await Seller.findById(userId);
                break;
            case 'shipper':
                user = await Shipper.findById(userId);
                break;
            default:
                throw new Error('Invalid role');
        }
        
        if (!user) {
            throw new Error('User not found');
        }
        
        // Verify current password
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }
        
        // Hash new password
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        
        // Update password
        user.password = hashedNewPassword;
        await user.save();
        
        return { message: 'Password updated successfully' };
    }
    
    // Deactivate user account
    static async deactivateAccount(userId, role) {
        let user;
        
        switch (role) {
            case 'customer':
                user = await Customer.findByIdAndUpdate(
                    userId, 
                    { isActive: false }, 
                    { new: true }
                );
                break;
            case 'seller':
                user = await Seller.findByIdAndUpdate(
                    userId, 
                    { isActive: false }, 
                    { new: true }
                );
                break;
            case 'shipper':
                user = await Shipper.findByIdAndUpdate(
                    userId, 
                    { isActive: false }, 
                    { new: true }
                );
                break;
            default:
                throw new Error('Invalid role');
        }
        
        if (!user) {
            throw new Error('User not found');
        }
        
        return { message: 'Account deactivated successfully' };
    }
    
    // Private helper method
    static _sanitizeUserData(user) {
        const userObj = user.toObject();
        delete userObj.password;
        delete userObj.loginAttempts;
        delete userObj.lockUntil;
        return userObj;
    }
}

export default ProfileService;