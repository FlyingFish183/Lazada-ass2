// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import ProfileService from '../../application/profileService.js';

class ProfileController {
  static async updateCustomer(req, res) {
    try {
      const userId = req.user.userId;
      console.log('Backend received updateData:', req.body);
      console.log('Backend received file:', req.file);
      
      // Process the request body and file
      let updateData = { ...req.body };
      
      // If there's an uploaded file, add the file path to updateData
      if (req.file) {
        updateData.image = `http://localhost:5000/uploads/profiles/${req.file.filename}`;
        console.log('Image uploaded to:', updateData.image);
      }
      
      // JSON fields are already parsed by parseFormDataFields middleware
      console.log('Processed updateData:', updateData);
      
      const updated = await ProfileService.updateCustomerProfile(userId, updateData);
      res.json({ success: true, user: updated });
    } catch (error) {
      console.error('ProfileController.updateCustomer error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateSeller(req, res) {
    try {
      const userId = req.user.userId;
      console.log('Backend received updateData:', req.body);
      console.log('Backend received file:', req.file);
      
      // Process the request body and file
      let updateData = { ...req.body };
      
      // If there's an uploaded file, add the file path to updateData
      if (req.file) {
        updateData.image = `http://localhost:5000/uploads/profiles/${req.file.filename}`;
        console.log('Image uploaded to:', updateData.image);
      }
      
      // JSON fields are already parsed by parseFormDataFields middleware
      console.log('Processed updateData:', updateData);
      
      const updated = await ProfileService.updateSellerProfile(userId, updateData);
      res.json({ success: true, user: updated });
    } catch (error) {
      console.error('ProfileController.updateSeller error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateShipper(req, res) {
    try {
      const userId = req.user.userId;
      console.log('ProfileController.updateShipper called with userId:', userId);
      console.log('Backend received updateData:', req.body);
      console.log('Backend received file:', req.file);
      
      // Process the request body and file
      let updateData = { ...req.body };
      
      // If there's an uploaded file, add the file path to updateData
      if (req.file) {
        updateData.image = `http://localhost:5000/uploads/profiles/${req.file.filename}`;
        console.log('Image uploaded to:', updateData.image);
      }
      
      // JSON fields are already parsed by parseFormDataFields middleware
      console.log('Processed updateData:', updateData);
      
      const updated = await ProfileService.updateShipperProfile(userId, updateData);
      console.log('Profile updated successfully, returning:', updated);
      res.json({ success: true, user: updated });
    } catch (error) {
      console.error('ProfileController.updateShipper error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateCustomerPassword(req, res) {
    try {
      const userId = req.user.userId;
      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ 
          success: false, 
          error: "Current password and new password are required" 
        });
      }

      await ProfileService.updateCustomerPassword(userId, currentPassword, newPassword);
      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateShipperPassword(req, res) {
    try {
      const userId = req.user.userId;
      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ 
          success: false, 
          error: "Current password and new password are required" 
        });
      }

      await ProfileService.updateShipperPassword(userId, currentPassword, newPassword);
      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateSellerPassword(req, res) {
    try {
      const userId = req.user.userId;
      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ 
          success: false, 
          error: "Current password and new password are required" 
        });
      }

      await ProfileService.updateSellerPassword(userId, currentPassword, newPassword);
      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

export default ProfileController;
