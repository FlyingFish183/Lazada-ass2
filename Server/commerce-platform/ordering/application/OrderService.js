// Server/commerce-platform/ordering/application/OrderService.js
import OrderDomainService from '../domain/services/OrderDomainService.js';
import MongoOrderRepository from '../infrastructure/repositories/MongoOrderRepository.js';
import ProductGatewayImpl from '../infrastructure/gateways/ProductGatewayImpl.js';
import CustomerGatewayImpl from '../infrastructure/gateways/CustomerGatewayImpl.js';

export default class OrderService {
  constructor() {
    const orderRepository = new MongoOrderRepository();
    const productGateway = new ProductGatewayImpl();
    const customerGateway = new CustomerGatewayImpl();
    
    this.domainService = new OrderDomainService({
      orderRepository,
      productGateway,
      customerGateway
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
