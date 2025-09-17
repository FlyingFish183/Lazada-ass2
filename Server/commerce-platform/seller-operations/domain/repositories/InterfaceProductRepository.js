// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/domain/repositories/InterfaceProductRepository.js

export default class InterfaceProductRepository {
  async create(productData) {
    throw new Error('Not implemented');
  }

  async updateByIdAndSeller(id, sellerId, updateData) {
    throw new Error('Not implemented');
  }

  async findByIdAndSeller(id, sellerId) {
    throw new Error('Not implemented');
  }

  async findAllBySeller(sellerId) {
    throw new Error('Not implemented');
  }

  async deleteById(id) {
    throw new Error('Not implemented');
  }
}
