// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID:

// catalog/infrastructure/reposistories/catalogProductReadRepository.js
import { ProductModel } from '../../../seller-operations/infrastructure/models/productSchema.js';
import InterfaceCatalogProductRepository from '../../domain/repositories/InterfaceCatalogProductRepository.js';

export default class CatalogProductReadRepository extends InterfaceCatalogProductRepository {
  async getRandomActiveProducts(limit = 20) {
    const pipeline = [
      { $match: { status: 'ACTIVE' } },
      { $sample: { size: Number(limit) || 20 } },
    ];
    const docs = await ProductModel.aggregate(pipeline).exec();
    
    // Filter out products with invalid price data
    const validDocs = docs.filter(item => {
      if (typeof item.price !== 'number' || isNaN(item.price) || item.price < 0) {
        console.warn(`Product ${item._id} has invalid price:`, item.price);
        return false;
      }
      return true;
    });
    
    return validDocs;
  }

  async searchProducts(params = {}) {
    const {
      searchQuery,
      category,
      color,
      rating,
      minPrice,
      maxPrice,
      sortBy,
      page = 1,
      limit = 20,
    } = params;

    console.log('Catalog search params:', { searchQuery, category, color, rating, minPrice, maxPrice, sortBy, page, limit });

    const query = { status: 'ACTIVE' };

    if (searchQuery) {
      query.name = { $regex: searchQuery, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }
    if (color) {
      const colorArr = Array.isArray(color)
        ? color
        : String(color)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
      if (colorArr.length) query.color = { $in: colorArr };
    }
    if (rating !== undefined) {
      const minRating = Number(rating);
      if (!Number.isNaN(minRating)) query.rating = { $gte: minRating };
    }

    // Add price range filtering
    if (minPrice !== undefined && minPrice !== null && minPrice !== 'null') {
      const min = Number(minPrice);
      if (!Number.isNaN(min) && min > 0) {
        if (!query.price) query.price = {};
        query.price.$gte = min;
      }
    }
    if (maxPrice !== undefined && maxPrice !== null && maxPrice !== 'null') {
      const max = Number(maxPrice);
      if (!Number.isNaN(max) && max > 0) {
        if (!query.price) query.price = {};
        query.price.$lte = max;
      }
    }

    let sort = {};
    switch (sortBy) {
      case 'price-low':
        sort = { price: 1 };
        break;
      case 'price-high':
        sort = { price: -1 };
        break;
      case 'rating':
        sort = { rating: -1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'featured':
      default:
        sort = { createdAt: -1 };
    }

    console.log('Final query:', JSON.stringify(query, null, 2));
    console.log('Sort:', sort);

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Math.min(100, Number(limit) || 20));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      ProductModel.find(query).sort(sort).skip(skip).limit(limitNum).lean().exec(),
      ProductModel.countDocuments(query).exec(),
    ]);

    // Filter out products with invalid price data and fix them
    const validItems = items.filter(item => {
      if (typeof item.price !== 'number' || isNaN(item.price) || item.price < 0) {
        console.warn(`Product ${item._id} has invalid price:`, item.price);
        return false;
      }
      return true;
    });

    return {
      items: validItems,
      total: validItems.length, // Use filtered count
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(validItems.length / limitNum) || 1,
    };
  }

  async getProductById(productId) {
    const product = await ProductModel.findOne({ 
      _id: productId,
      status: 'ACTIVE' 
    }).lean().exec();
    
    // Check if product has valid price data
    if (product && (typeof product.price !== 'number' || isNaN(product.price) || product.price < 0)) {
      console.warn(`Product ${productId} has invalid price:`, product.price);
      return null; // Return null for products with invalid price
    }
    
    return product;
  }

  async getProductsBySellerId(sellerId, filters = {}) {
    const { category, page = 1, limit = 20 } = filters;
    
    const query = { 
      sellerId: sellerId,
      status: 'ACTIVE' 
    };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Math.min(100, Number(limit) || 20));
    const skip = (pageNum - 1) * limitNum;
    
    const products = await ProductModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean()
      .exec();
    
    // Filter out products with invalid price data
    const validProducts = products.filter(item => {
      if (typeof item.price !== 'number' || isNaN(item.price) || item.price < 0) {
        console.warn(`Product ${item._id} has invalid price:`, item.price);
        return false;
      }
      return true;
    });
      
    return validProducts;
  }
}
