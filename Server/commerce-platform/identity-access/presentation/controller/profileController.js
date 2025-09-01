import ProfileService from '../../application/profileService.js';

export class ProfileController {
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
      const updated = await ProfileService.updateShipperProfile(userId, req.body);
      res.json({ success: true, user: updated });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

export default ProfileController;
