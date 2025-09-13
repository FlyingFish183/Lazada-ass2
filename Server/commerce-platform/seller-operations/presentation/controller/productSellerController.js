// seller-operations/presentation/controller/productSellerController.js
import ProductSellerService from '../../application/productSellerService.js';

const service = new ProductSellerService();

const ProductSellerController = {
  async listProducts(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      console.log('ProductSellerController: Listing products for sellerId:', sellerId);
      const products = await service.listProducts(sellerId);
      console.log('ProductSellerController: Products to return:', products);
      return res.status(200).json({ success: true, products });
    } catch (err) {
      console.error('ProductSellerController: Error listing products:', err);
      return next(err);
    }
  },

  async addProduct(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      console.log('Controller: Adding product with payload:', req.body);
      console.log('Controller: Description in payload:', req.body.description);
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
      console.log('=== BACKEND UPDATE CONTROLLER DEBUG ===');
      console.log('Controller: Updating product with ID:', id);
      console.log('Controller: Seller ID:', sellerId);
      console.log('Controller: Request body:', req.body);
      console.log('Controller: Status in request:', req.body.status);
      
      const product = await service.updateProduct(sellerId, id, req.body);
      
      console.log('Controller: Updated product result:', product);
      console.log('Controller: Updated product status:', product?.status);
      console.log('=== END BACKEND UPDATE CONTROLLER DEBUG ===');
      
      return res.status(200).json({ success: true, product });
    } catch (err) {
      console.error('Controller: Error updating product:', err);
      return next(err);
    }
  },

  async deleteProduct(req, res, next) {
    try {
      const sellerId = req.user?.userId;
      const { id } = req.params;
      console.log('ProductSellerController: Deleting product:', id, 'for seller:', sellerId);
      await service.deleteProduct(sellerId, id);
      console.log('ProductSellerController: Product deleted successfully');
      return res.status(200).json({ success: true, message: 'Product deleted successfully' });
    } catch (err) {
      console.error('ProductSellerController: Error deleting product:', err);
      return next(err);
    }
  }
};

export default ProductSellerController;
