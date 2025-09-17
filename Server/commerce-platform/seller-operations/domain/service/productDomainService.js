// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/domain/service/productDomainService.js

export default class ProductDomainService {
  constructor({ productRepository, sellerGateway }) {
    this.productRepository = productRepository;
    this.sellerGateway = sellerGateway;
  }

  async addProductForSeller(sellerId, payload) {
    // Build aggregate input with defaults enforced at domain layer
    console.log('ProductDomainService: Adding product with payload:', payload);
    console.log('ProductDomainService: Description in payload:', payload.description);
    
    const productData = {
      sellerId,
      img: payload.img || [],
      name: payload.name,
      description: payload.description || '',
      category: payload.category,
      color: payload.color || [],
      size: payload.size || [],
      rating: payload.rating,
      price: payload.price,
      quantity: payload.quantity ?? 0,
      status: payload.status || 'ACTIVE',
    };
    
    console.log('ProductDomainService: Final productData:', productData);

    const { entity, id } = await this.productRepository.create(productData);

    // Side effect: add reference in seller aggregate
    await this.sellerGateway.addListingProduct(sellerId, id);

    return entity;
  }

  async listProductsForSeller(sellerId) {
    console.log('ProductDomainService: Listing products for sellerId:', sellerId);
    const products = await this.productRepository.findAllBySeller(sellerId);
    console.log('ProductDomainService: Retrieved products:', products);
    return products;
  }

  async updateProductForSeller(sellerId, productId, payload) {
    const update = {};
    const allowed = ['img', 'name', 'description', 'category', 'color', 'size', 'rating', 'price', 'quantity', 'status'];
    for (const key of allowed) {
      if (payload[key] !== undefined) update[key] = payload[key];
    }

    const updated = await this.productRepository.updateByIdAndSeller(productId, sellerId, update);
    if (!updated) throw new Error('Product not found or not owned by seller');
    return updated;
  }

  async deleteProductForSeller(sellerId, productId) {
    // First verify the product belongs to the seller
    const product = await this.productRepository.findByIdAndSeller(productId, sellerId);
    if (!product) throw new Error('Product not found or not owned by seller');
    
    // Delete the product
    await this.productRepository.deleteById(productId);
    
    // Remove reference from seller aggregate
    await this.sellerGateway.removeListingProduct(sellerId, productId);
    
    return { success: true };
  }
}
