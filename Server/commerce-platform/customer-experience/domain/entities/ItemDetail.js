// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customer-experience/domain/entities/ItemDetail.js
export default class ItemDetail {
  constructor({ productId, quantity = 1, color = null, size = null, price = 0 }) {
    if (!productId) throw new Error("ProductId is required");
    if (quantity <= 0) throw new Error("Quantity must be greater than 0");
    if (price < 0) throw new Error("Price cannot be negative");

    this.productId = productId;
    this.quantity = quantity;
    this.color = color;
    this.size = size;
    this.price = price;
    this.subTotal = this.quantity * this.price;
  }

  static fromObject(obj) {
    return new ItemDetail({
      productId: obj.productId,
      quantity: obj.quantity ?? 1,
      color: obj.color ?? null,
      size: obj.size ?? null,
      price: obj.price ?? 0
    });
  }

  toObject() {
    return {
      productId: this.productId,
      quantity: this.quantity,
      color: this.color,
      size: this.size,
      price: this.price,
      subTotal: this.subTotal
    };
  }
}
