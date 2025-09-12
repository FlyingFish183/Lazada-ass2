import ProfileService from '../../application/profileService.js';

class ProfileController {
  static async updateCustomer(req, res) {
    try {
      const userId = req.user.userId;
      const updated = await ProfileService.updateCustomerProfile(userId, req.body);
      res.json({ success: true, user: updated });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateSeller(req, res) {
    try {
      const userId = req.user.userId;
      const updated = await ProfileService.updateSellerProfile(userId, req.body);
      res.json({ success: true, user: updated });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  static async updateShipper(req, res) {
    try {
      const userId = req.user.userId;
      console.log('ProfileController.updateShipper called with userId:', userId);
      console.log('Request body:', JSON.stringify(req.body, null, 2));
      
      const updated = await ProfileService.updateShipperProfile(userId, req.body);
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
