// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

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
      console.log('=== ADD PRODUCT CONTROLLER DEBUG ===');
      console.log('Controller: Request headers:', req.headers);
      console.log('Controller: Content-Type:', req.headers['content-type']);
      console.log('Controller: Adding product with payload:', req.body);
      console.log('Controller: Description in payload:', req.body.description);
      console.log('Controller: Uploaded files:', req.files);
      console.log('Controller: Files type:', typeof req.files);
      console.log('Controller: Files length:', req.files ? req.files.length : 'undefined');
      if (req.files && req.files.length > 0) {
        console.log('Controller: First file details:', req.files[0]);
      }
      console.log('=== END ADD PRODUCT CONTROLLER DEBUG ===');
      
      // Process uploaded images
      let images = [];
      if (req.files && req.files.length > 0) {
        console.log('Processing uploaded files:', req.files);
        images = req.files.map(file => {
          const imageUrl = `http://localhost:5000/uploads/products/${file.filename}`;
          console.log('Generated image URL:', imageUrl);
          return {
            url: imageUrl,
            alt: file.originalname
          };
        });
        console.log('Processed images array:', images);
      } else {
        console.log('No files uploaded');
      }
      
      // Normalize color and size to arrays
      const normalizedColor = Array.isArray(req.body.color) ? req.body.color : 
                             (req.body.color ? [req.body.color] : []);
      const normalizedSize = Array.isArray(req.body.size) ? req.body.size : 
                            (req.body.size ? [req.body.size] : []);
      
      // Validate and convert price to number
      const price = parseFloat(req.body.price);
      if (isNaN(price) || price < 0) {
        return res.status(400).json({ 
          success: false, 
          error: 'Price must be a valid positive number' 
        });
      }

      // Add images to the product data
      const productData = {
        ...req.body,
        price: price, // Ensure price is a number
        color: normalizedColor,
        size: normalizedSize,
        img: images
      };
      
      console.log('Controller: Product data with images:', productData);
      const product = await service.addProduct(sellerId, productData);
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
      console.log('Controller: Uploaded files:', req.files);
      console.log('Controller: Status in request:', req.body.status);
      
      // Process uploaded images if any
      let images = [];
      if (req.files && req.files.length > 0) {
        images = req.files.map(file => ({
          url: `http://localhost:5000/uploads/products/${file.filename}`,
          alt: file.originalname
        }));
      }
      
      // Normalize color and size to arrays
      const normalizedColor = Array.isArray(req.body.color) ? req.body.color : 
                             (req.body.color ? [req.body.color] : []);
      const normalizedSize = Array.isArray(req.body.size) ? req.body.size : 
                            (req.body.size ? [req.body.size] : []);
      
      // Validate and convert price to number if provided
      let updateData = {
        ...req.body,
        color: normalizedColor,
        size: normalizedSize,
        ...(images.length > 0 && { img: images })
      };

      // Ensure price is a number if it's being updated
      if (req.body.price !== undefined) {
        const price = parseFloat(req.body.price);
        if (isNaN(price) || price < 0) {
          return res.status(400).json({ 
            success: false, 
            error: 'Price must be a valid positive number' 
          });
        }
        updateData.price = price;
      }
      
      console.log('Controller: Update data with images:', updateData);
      
      const product = await service.updateProduct(sellerId, id, updateData);
      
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
