// seller-operations/domain/entities/Product.js

export default class Product {
  constructor({ id, sellerId, img = [], name, category, color = [], size = [], rating = 5, quantity = 0, status }) {
    this.id = id; // maps to MongoDB _id
    this.sellerId = sellerId;
    this.img = img;
    this.name = name;
    this.category = category;
    this.color = color;
    this.size = size;
    this.rating = rating;
    this.quantity = quantity;
    this.status = status;
  }
}
