// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Server/commerce-platform/ordering/application/OrderService.js
import OrderDomainService from '../domain/services/OrderDomainService.js';
import ProductGatewayImpl from '../infrastructure/gateways/ProductGatewayImpl.js';
import CustomerGatewayImpl from '../infrastructure/gateways/CustomerGatewayImpl.js';
import HubGatewayImpl from '../infrastructure/gateways/HubGatewayImpl.js';
import MongoOrderRepository from "../infrastructure/reposistories/MongoOrderRepository.js";
import ShoppingCardService from '../../customer-experience/application/ShoppingCardService.js';

export default class OrderService {
  constructor(hubApplicationService) {
    const orderRepository = new MongoOrderRepository();
    const productGateway = new ProductGatewayImpl();
    const customerGateway = new CustomerGatewayImpl();
    const hubGateway = hubApplicationService ? new HubGatewayImpl(hubApplicationService) : null;
    const cartService = new ShoppingCardService();
    
    this.domainService = new OrderDomainService({
      orderRepository,
      productGateway,
      customerGateway,
      hubGateway,
      cartService
    });
  }

  async createOrder(customerId, items, shippingAddress) {
    return this.domainService.createOrderFromItems(customerId, items, shippingAddress);
  }

  async getCustomerOrders(customerId) {
    return this.domainService.getOrdersByCustomer(customerId);
  }

  async getOrderById(orderId, customerId) {
    return this.domainService.getOrderById(orderId, customerId);
  }

  async updateOrderStatus(orderId, newStatus, customerId) {
    return this.domainService.updateOrderStatus(orderId, newStatus, customerId);
  }
}
