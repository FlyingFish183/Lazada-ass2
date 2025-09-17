// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/domain/services/OrderDomainService.js
import { Order } from '../aggregates/Order-aggregate.js';
import { Address } from '../valueObjects/Address.js';
import ShoppingCardService from '../../../customer-experience/application/ShoppingCardService.js';

export default class OrderDomainService {
  constructor({ orderRepository, productGateway, customerGateway, hubGateway, cartService }) {
    this.orderRepository = orderRepository;
    this.productGateway = productGateway;
    this.customerGateway = customerGateway;
    this.hubGateway = hubGateway;
    this.cartService = cartService;
  }

  async createOrderFromItems(customerId, items, shippingAddress) {
    if (!items || items.length === 0) {
      throw new Error('Order items are required');
    }

    // Get customer details to use their name and phone
    const customer = await this.customerGateway.getCustomerById(customerId);
    if (!customer) {
      throw new Error('Customer not found');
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

    // Create address value object using customer info + shipping address
    const address = new Address(
      customer.fullname,           // name
      customer.phone,              // phone
      shippingAddress.street,
      shippingAddress.city,
      shippingAddress.country,     // country (5th parameter)
      shippingAddress.district,    // district (6th parameter)
      shippingAddress.postalCode   // postalCode (7th parameter, optional)
    );

    console.log('Address created:', address);
    console.log('Address toPrimitives:', address.toPrimitives());

    // Create order aggregate
    const order = new Order(customerId, address);

    // Add items to order with current product prices
    for (const item of items) {
      const product = await this.productGateway.getProductById(item.productId);
      // Use a default price if product doesn't have price (for existing products)
      const price = product.price || 99.99;
      order.addItem(item.productId, item.quantity, item.color, item.size, price);
    }

    // Verify hub exists for the district BEFORE proceeding
    if (this.hubGateway) {
      await this.hubGateway.verifyHubExistsForDistrict(order.address.district);
    }

    // Save order with hub information
    const savedOrder = await this.orderRepository.save(order);

    // Allocate order to hub and update deliveryInfo
    if (this.hubGateway) {
      const hubAllocationResult = await this.hubGateway.allocateOrderToHub(savedOrder.orderId, savedOrder.address.district);
      
      if (hubAllocationResult && hubAllocationResult.id) {
        savedOrder.updateDeliveryInfo(hubAllocationResult.id);
        const finalOrder = await this.orderRepository.save(savedOrder);
        
        // Update product quantities after successful hub allocation
        for (const item of items) {
          await this.productGateway.updateProductQuantity(item.productId, -item.quantity);
        }

        // Remove specific items from customer cart using cart service
        console.log(`About to remove ${items.length} items from cart for customer ${customerId}`);
        for (const item of items) {
          console.log(`Removing item: ${item.productId} for customer: ${customerId}`);
          await this.cartService.remove(customerId, item.productId);
        }
        console.log('Cart removal completed');

        // Add order to customer's order list
        await this.customerGateway.addOrderToCustomer(customerId, finalOrder.orderId);

        return finalOrder;
      }
    }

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
    const previousStatus = order.status;
    order.updateStatus(newStatus);
    const updatedOrder = await this.orderRepository.save(order);

    return updatedOrder;
  }
}
