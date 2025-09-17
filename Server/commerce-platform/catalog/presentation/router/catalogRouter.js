// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// catalog/presentation/router/catalogRouter.js
import { Router } from 'express';
import ProductCustomerService from '../../application/productCustomerService.js';

const router = Router();
const service = new ProductCustomerService();

// Simple presentation model mapping (DTO)
const toProductView = (p) => ({
  id: p._id?.toString?.() || p.id,
  sellerId: p.sellerId?.toString?.() || p.sellerId,
  name: p.name,
  description: p.description,
  category: p.category,
  img: p.img,
  color: p.color,
  size: p.size,
  rating: p.rating,
  price: p.price,
  quantity: p.quantity,
  status: p.status,
});

// GET /catalog/landing-products?limit=20
router.get('/landing-products', async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const products = await service.getLandingProducts(limit);
    return res.json({ success: true, items: products.map(toProductView) });
  } catch (err) {
    next(err);
  }
});

// GET /catalog/search
// query: searchQuery, category, color (comma-separated), rating, minPrice, maxPrice, sortBy, page, limit
router.get('/search', async (req, res, next) => {
  try {
    const {
      searchQuery,
      category,
      color,
      rating,
      minPrice,
      maxPrice,
      sortBy,
      page,
      limit,
    } = req.query;

    const result = await service.search({
      searchQuery,
      category,
      color,
      rating,
      minPrice,
      maxPrice,
      sortBy,
      page,
      limit,
    });

    return res.json({
      success: true,
      ...result,
      items: result.items.map(toProductView),
    });
  } catch (err) {
    next(err);
  }
});

// GET /catalog/products/:id
router.get('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await service.getProductById(id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        error: 'Product not found' 
      });
    }
    
    return res.json({ 
      success: true, 
      product: toProductView(product) 
    });
  } catch (err) {
    next(err);
  }
});

// GET /catalog/sellers/:id - Get seller info for shop display
router.get('/sellers/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const seller = await service.getSellerById(id);
    
    if (!seller) {
      return res.status(404).json({ 
        success: false, 
        error: 'Seller not found' 
      });
    }
    
    // Calculate seller rating from their actual products
    const averageRating = await service.calculateSellerRating(id);

    // Map seller data to simplified shop info format (only rating, products, name, description)
    const shopInfo = {
      id: seller.userID,
      name: seller.businessName || seller.username,
      ratings: averageRating,
      products: seller.listingProduct?.length || 0,
      businessDescription: seller.businessDescription || "No description available",
      lastLogin: seller.lastLogin
    };
    
    return res.json({ 
      success: true, 
      shop: shopInfo 
    });
  } catch (err) {
    next(err);
  }
});

// GET /catalog/sellers/:id/products - Get products by seller ID
router.get('/sellers/:id/products', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category, page = 1, limit = 20 } = req.query;
    
    // Get seller info first to verify seller exists
    const seller = await service.getSellerById(id);
    if (!seller) {
      return res.status(404).json({ 
        success: false, 
        error: 'Seller not found' 
      });
    }
    
    // Get products by seller ID with optional category filter
    const products = await service.getProductsBySellerId(id, { category, page, limit });
    
    return res.json({ 
      success: true, 
      products: products.map(toProductView),
      seller: {
        id: seller.userID,
        name: seller.businessName || seller.username,
        businessDescription: seller.businessDescription || "No description available"
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
