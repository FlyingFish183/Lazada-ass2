// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/domain/entities/Product.js

export default class Product {
  constructor({ id, sellerId, img = [], name, description = '', category, color = [], size = [], rating = 5, price, quantity = 0, status }) {
    this.id = id; // maps to MongoDB _id
    this.sellerId = sellerId;
    this.img = img;
    this.name = name;
    this.description = description;
    this.category = category;
    this.color = color;
    this.size = size;
    this.rating = rating;
    this.price = price;
    this.quantity = quantity;
    this.status = status;
  }

  toJSON() {
    return {
      id: this.id,
      sellerId: this.sellerId,
      img: this.img,
      name: this.name,
      description: this.description,
      category: this.category,
      color: this.color,
      size: this.size,
      rating: this.rating,
      price: this.price,
      quantity: this.quantity,
      status: this.status
    };
  }
}
