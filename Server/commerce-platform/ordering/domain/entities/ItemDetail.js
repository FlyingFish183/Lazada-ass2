// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/domain/entities/ItemDetail.js
export class ItemDetail {
  constructor(productId, quantity, color, size, price) {
    // Validate required fields
    if (!productId) {
      throw new Error('Product ID is required');
    }
    
    if (typeof quantity !== 'number' || quantity <= 0) {
      throw new Error('Quantity must be a positive number');
    }
    
    if (typeof price !== 'number' || price < 0) {
      throw new Error('Price must be a non-negative number');
    }
    
    this.productId = productId.toString();
    this.quantity = quantity;
    this.color = color || undefined; // Make optional
    this.size = size || undefined;   // Make optional
    this.price = price;
    this.subTotal = this.calculateSubTotal();
  }

  calculateSubTotal() {
    return this.quantity * this.price;
  }

  updateQuantity(newQuantity) {
    if (typeof newQuantity !== 'number' || newQuantity <= 0) {
      throw new Error('Quantity must be a positive number');
    }
    this.quantity = newQuantity;
    this.subTotal = this.calculateSubTotal();
  }

  toPrimitives() {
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
