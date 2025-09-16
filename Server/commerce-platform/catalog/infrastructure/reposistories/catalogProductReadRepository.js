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
    return docs;
  }

  async searchProducts(params = {}) {
    const {
      searchQuery,
      category,
      color,
      rating,
      // priceRange, shipping are not in schema yet
      sortBy,
      page = 1,
      limit = 20,
    } = params;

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

    let sort = {};
    switch (sortBy) {
      case 'rating_desc':
        sort = { rating: -1 };
        break;
      case 'rating_asc':
        sort = { rating: 1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'name_asc':
        sort = { name: 1 };
        break;
      case 'name_desc':
        sort = { name: -1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Math.min(100, Number(limit) || 20));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      ProductModel.find(query).sort(sort).skip(skip).limit(limitNum).lean().exec(),
      ProductModel.countDocuments(query).exec(),
    ]);

    return {
      items,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    };
  }

  async getProductById(productId) {
    const product = await ProductModel.findOne({ 
      _id: productId,
      status: 'ACTIVE' 
    }).lean().exec();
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
      
    return products;
  }
}
