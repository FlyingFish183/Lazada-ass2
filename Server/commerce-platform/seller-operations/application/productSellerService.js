// seller-operations/application/productSellerService.js
import ProductRepository from '../infrastructure/reposistories/productRepository.js';
import SellerModel from '../../identity-access/infrastructure/models/sellerSchema.js';

export default class ProductSellerService {
  constructor() {
    this.repo = new ProductRepository();
  }

  async addProduct(sellerId, payload) {
    const product = {
      sellerId,
      img: payload.img || [],
      name: payload.name,
      category: payload.category,
      color: payload.color || [],
      size: payload.size || [],
      rating: payload.rating,
      quantity: payload.quantity ?? 0,
      status: payload.status || 'ACTIVE',
    };
    const { entity, id } = await this.repo.create(product);
    // Reference the product in seller's listingProduct
    await SellerModel.findByIdAndUpdate(
      sellerId,
      { $addToSet: { listingProduct: id } },
      { new: true }
    );
    return entity;
  }

  async updateProduct(sellerId, id, payload) {
    const update = {};
    const allowed = ['img', 'name', 'category', 'color', 'size', 'rating', 'quantity', 'status'];
    for (const k of allowed) {
      if (payload[k] !== undefined) update[k] = payload[k];
    }
    const updated = await this.repo.updateByIdAndSeller(id, sellerId, update);
    if (!updated) throw new Error('Product not found or not owned by seller');
    return updated;
  }
}

