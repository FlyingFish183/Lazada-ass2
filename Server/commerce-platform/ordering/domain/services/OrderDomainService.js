// ordering/domain/services/OrderDomainService.js
import { Order } from '../aggregates/Order-aggregate.js';
import { Address } from '../valueObjects/Address.js';

export default class OrderDomainService {
  constructor({ orderRepository, productGateway, customerGateway }) {
    this.orderRepository = orderRepository;
    this.productGateway = productGateway;
    this.customerGateway = customerGateway;
  }

  async createOrderFromItems(customerId, items, shippingAddress) {
    if (!items || items.length === 0) {
      throw new Error('Order items are required');
    }

    // Validate products and stock for the specific items
    for (const item of items) {
      const product = await this.productGateway.getProductById(item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`);
      }
    }

    // Create address value object
    const address = new Address(
      shippingAddress.name,
      shippingAddress.phone,
      shippingAddress.street,
      shippingAddress.city,
      shippingAddress.country,
      shippingAddress.postalCode
    );

    // Create order aggregate
    const order = new Order(customerId, address);

    // Add items to order with current product prices
    for (const item of items) {
      const product = await this.productGateway.getProductById(item.productId);
      order.addItem(item.productId, item.quantity, item.color, item.size, product.price);
    }

    // Save order
    const savedOrder = await this.orderRepository.save(order);

    // Update product quantities
    for (const item of items) {
      await this.productGateway.updateProductQuantity(item.productId, -item.quantity);
    }

    // Remove specific items from customer cart
    for (const item of items) {
      await this.customerGateway.removeItemFromCart(customerId, item.productId, item.color, item.size);
    }

    // Add order to customer's order list
    await this.customerGateway.addOrderToCustomer(customerId, savedOrder.orderId);

    return savedOrder;
  }

  async getOrdersByCustomer(customerId) {
    return this.orderRepository.findByCustomerId(customerId);
  }

  async getOrderById(orderId, customerId) {
    const order = await this.orderRepository.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    // Verify order belongs to customer
    if (order.customerId !== customerId) {
      throw new Error('Order not found');
    }

    return order;
  }

  async updateOrderStatus(orderId, newStatus, customerId) {
    const order = await this.getOrderById(orderId, customerId);
    order.updateStatus(newStatus);
    return this.orderRepository.save(order);
  }
}
