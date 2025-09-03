// customer-experience/domain/entities/ItemDetail.js
export default class ItemDetail {
  constructor({ productId, quantity = 1, color = null, size = null }) {
    this.productId = productId;
    this.quantity = quantity;
    this.color = color;
    this.size = size;
  }

  static fromObject(obj) {
    return new ItemDetail({
      productId: obj.productId,
      quantity: obj.quantity || 1,
      color: obj.color || null,
      size: obj.size || null
    });
  }

  toObject() {
    return {
      productId: this.productId,
      quantity: this.quantity,
      color: this.color,
      size: this.size
    };
  }

  updateQuantity(newQuantity) {
    if (newQuantity <= 0) throw new Error('Quantity must be greater than 0');
    this.quantity = newQuantity;
  }

  incrementQuantity(amount = 1) {
    this.quantity += amount;
  }
}
