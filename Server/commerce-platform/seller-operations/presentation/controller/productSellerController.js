// seller-operations/presentation/controller/productSellerController.js
import ProductSellerService from '../../application/productSellerService.js';

const service = new ProductSellerService();

const ProductSellerController = {
  async listProducts(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      const products = await service.listProducts(sellerId);
      return res.status(200).json({ success: true, products });
    } catch (err) {
      return next(err);
    }
  },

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
  }
};

export default ProductSellerController;
