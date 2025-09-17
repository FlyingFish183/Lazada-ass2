// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customer-experience/infrastructure/gateways/mongoProductGateway.js
import { ProductModel } from '../../../seller-operations/infrastructure/models/productSchema.js';
import ProductGateway from '../../domain/gateways/ProductGateway.js';

export default class MongoProductGateway extends ProductGateway {
  async getProductsByIds(productIds) {
    const products = await ProductModel.find({ 
      _id: { $in: productIds },
      status: 'ACTIVE' 
    }).lean();
    return products;
  }

  async getProductById(productId) {
    const product = await ProductModel.findOne({ 
      _id: productId,
      status: 'ACTIVE' 
    }).lean();
    return product;
  }
}
