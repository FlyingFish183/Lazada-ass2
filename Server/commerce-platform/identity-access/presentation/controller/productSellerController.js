// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// identity-access/presentation/controller/productSellerController.js
import ProductSellerService from '../../application/productSellerService.js';

const service = new ProductSellerService();

const ProductSellerController = {
  async addProduct(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      const product = await service.addProduct(sellerId, req.body);
      return res.status(201).json({ success: true, product });
    } catch (err) {
      return next(err);
    }
  },

  async updateProduct(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      const { id } = req.params;
      const product = await service.updateProduct(sellerId, id, req.body);
      return res.status(200).json({ success: true, product });
    } catch (err) {
      return next(err);
    }
  },

  async getSellerInfo(req, res, next) {
    try {
      const { sellerId } = req.params;
      const sellerInfo = await service.getSellerInfo(sellerId);
      return res.status(200).json({ success: true, data: sellerInfo });
    } catch (err) {
      return next(err);
    }
  }
};

export default ProductSellerController;
