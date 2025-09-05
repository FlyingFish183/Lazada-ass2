// seller-operations/domain/service/productDomainService.js

export default class ProductDomainService {
  constructor({ productRepository, sellerGateway }) {
    this.productRepository = productRepository;
    this.sellerGateway = sellerGateway;
  }

  async addProductForSeller(sellerId, payload) {
    // Build aggregate input with defaults enforced at domain layer
    const productData = {
      sellerId,
      img: payload.img || [],
      name: payload.name,
      category: payload.category,
      color: payload.color || [],
      size: payload.size || [],
      rating: payload.rating,
      price: payload.price,
      quantity: payload.quantity ?? 0,
      status: payload.status || 'ACTIVE',
    };

    const { entity, id } = await this.productRepository.create(productData);

    // Side effect: add reference in seller aggregate
    await this.sellerGateway.addListingProduct(sellerId, id);

    return entity;
  }

  async listProductsForSeller(sellerId) {
    return await this.productRepository.findAllBySeller(sellerId);
  }

  async updateProductForSeller(sellerId, productId, payload) {
    const update = {};
    const allowed = ['img', 'name', 'category', 'color', 'size', 'rating', 'price', 'quantity', 'status'];
    for (const key of allowed) {
      if (payload[key] !== undefined) update[key] = payload[key];
    }

    const updated = await this.productRepository.updateByIdAndSeller(productId, sellerId, update);
    if (!updated) throw new Error('Product not found or not owned by seller');
    return updated;
  }
}
