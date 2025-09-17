// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// domain/aggregates/Order.js
import { ItemDetail } from "../entities/ItemDetail.js";
import { TotalAmount } from "../valueObjects/TotalAmount.js";
import { Address } from "../valueObjects/Address.js"; 

export class Order {
  constructor(customerId, address) {
    this.orderId = null; // Will be set by repository after save
    this.customerId = customerId;
    this.address = address;
    this.items = [];
    this.totalAmount = new TotalAmount(0);
    this.deliveryInfo = { deliveryFee: 0 }; // Initialize with default delivery info
    this.status = 'PENDING';
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  addItem(productId, quantity, color, size, price) {
    const item = new ItemDetail(productId, quantity, color, size, price);
    this.items.push(item);
    this._recalculateTotal();
  }

  updateStatus(newStatus) {
    this.status = newStatus.toUpperCase();
    this.updatedAt = new Date();
  }

  updateDeliveryInfo(hubId, shipperName = null, shipperPhone = null, deliveryFee = 0) {
    this.deliveryInfo = {
      hubId,
      shipperName,
      shipperPhone,
      deliveryFee
    };
    this.updatedAt = new Date();
  }

  _recalculateTotal() {
    const sum = this.items.reduce((acc, item) => acc + item.subTotal, 0);
    this.totalAmount = new TotalAmount(sum);
  }

  static fromPrimitives(data) {
    const order = new Order(data.customerId, data.address);
    order.orderId = data.orderId;
    order.items = data.items || [];
    order.totalAmount = new TotalAmount(data.totalAmount || 0);
    order.deliveryInfo = data.deliveryInfo || { deliveryFee: 0 };
    order.status = data.status || 'PENDING';
    order.createdAt = data.createdAt || new Date();
    order.updatedAt = data.updatedAt || new Date();
    return order;
  }

  toPrimitives() {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      address: this.address && typeof this.address.toPrimitives === 'function' 
        ? this.address.toPrimitives() 
        : this.address,
      items: this.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        color: item.color || undefined,
        size: item.size || undefined,
        price: item.price,
        subTotal: item.subTotal
      })),
      totalAmount: this.totalAmount.value,
      deliveryInfo: this.deliveryInfo,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
