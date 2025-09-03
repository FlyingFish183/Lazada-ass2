// ordering/domain/entities/ItemDetail.js
export class ItemDetail {
  constructor(productId, quantity, color, size, price) {
    if (!productId || quantity <= 0 || price < 0) {
      throw new Error('Invalid item details');
    }
    this.productId = productId;
    this.quantity = quantity;
    this.color = color;
    this.size = size;
    this.price = price;
    this.subTotal = quantity * price;
  }

  updateQuantity(newQuantity) {
    if (newQuantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    this.quantity = newQuantity;
    this.subTotal = newQuantity * this.price;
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
