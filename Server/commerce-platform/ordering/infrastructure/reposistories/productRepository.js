// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/infrastructure/reposistories/productRepository.js
import InterfaceProductRepository from '../../domain/repositories/InterfaceProductRepository.js';
import Product from '../../domain/entities/Product.js';
import { ProductModel } from '../models/productSchema.js';

export default class ProductRepository extends InterfaceProductRepository {
  async create(productData) {
    const doc = await ProductModel.create(productData);
    const entity = this._toDomainEntity(doc);
    return { entity, id: doc._id.toString() };
  }

  async updateByIdAndSeller(id, sellerId, updateData) {
    const doc = await ProductModel.findOneAndUpdate(
      { _id: id, sellerId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    return doc ? this._toDomainEntity(doc) : null;
  }

  async findByIdAndSeller(id, sellerId) {
    const doc = await ProductModel.findOne({ _id: id, sellerId });
    return doc ? this._toDomainEntity(doc) : null;
  }

  async findAllBySeller(sellerId) {
    const docs = await ProductModel.find({ sellerId }).sort({ createdAt: -1 });
    return docs.map((d) => this._toDomainEntity(d));
  }

  _toDomainEntity(doc) {
    if (!doc) return null;
    const { _id, sellerId, img, name, category, color, size, rating, quantity, status } = doc.toObject();
    return new Product({ id: _id.toString(), sellerId, img, name, category, color, size, rating, quantity, status });
  }
}

