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
    console.log('ProductRepository: Finding products for sellerId:', sellerId);
    const docs = await ProductModel.find({ sellerId }).sort({ createdAt: -1 });
    console.log('ProductRepository: Found documents:', docs);
    const entities = docs.map((d) => this._toDomainEntity(d));
    console.log('ProductRepository: Mapped entities:', entities);
    return entities;
  }

  async deleteById(id) {
    const result = await ProductModel.findByIdAndDelete(id);
    return result !== null;
  }

  _toDomainEntity(doc) {
    if (!doc) return null;
    console.log('ProductRepository: Converting document to entity:', doc);
    const docObject = doc.toObject();
    console.log('ProductRepository: Document object:', docObject);
    const { _id, sellerId, img, name, description, category, color, size, rating, price, quantity, status } = docObject;
    const product = new Product({ id: _id.toString(), sellerId, img, name, description, category, color, size, rating, price, quantity, status });
    console.log('ProductRepository: Created product entity:', product);
    return product;
  }
}

