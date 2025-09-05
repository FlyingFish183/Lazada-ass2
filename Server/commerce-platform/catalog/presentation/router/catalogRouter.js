// catalog/presentation/router/catalogRouter.js
import { Router } from 'express';
import ProductCustomerService from '../../application/productCustomerService.js';

const router = Router();
const service = new ProductCustomerService();

// Simple presentation model mapping (DTO)
const toProductView = (p) => ({
  id: p._id?.toString?.() || p.id,
  name: p.name,
  category: p.category,
  img: p.img,
  color: p.color,
  size: p.size,
  rating: p.rating,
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
// query: searchQuery, category, color (comma-separated), rating, priceRange, shipping, sortBy, page, limit
router.get('/search', async (req, res, next) => {
  try {
    const {
      searchQuery,
      category,
      color,
      rating,
      sortBy,
      page,
      limit,
    } = req.query;

    const result = await service.search({
      searchQuery,
      category,
      color,
      rating,
      sortBy,
      page,
      limit,
      // shipping, priceRange intentionally ignored for now due to schema constraints
    });

    return res.json({
      success: true,
      ...result,
      items: result.items.map(toProductView),
      note: 'shipping and price filters not supported yet in schema',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
