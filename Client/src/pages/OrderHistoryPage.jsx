// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useEffect, useState } from "react";
import { fetchShoppingHistoryAPI } from "../components/features/customer/customerAPI.js";
import OrderItemCard from "../components/commons/OrderItemCard.jsx";

// Helper functions for order ID handling
const getOrderId = (order) => {
  if (!order) return '';
  // Check for orderId, _id, and id fields (backend may return orderId)
  if (order.orderId) return order.orderId.toString();
  if (order._id) return order._id.toString();
  if (order.id) return order.id.toString();
  return '';
};

const formatOrderId = (id, length = 8) => {
  if (!id) return 'N/A';
  try {
    const idStr = id.toString();
    return `#${idStr.substring(0, length)}${idStr.length > length ? '...' : ''}`;
  } catch (error) {
    console.error('Error formatting order ID:', error);
    return 'N/A';
  }
};

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await fetchShoppingHistoryAPI(token);
        console.log("Shopping history API returned:", data);
        
        // Debug: Log the first order to check its structure
        if (Array.isArray(data) && data.length > 0) {
          console.log('First customer order:', data[0]);
          console.log('Customer order ID fields:', {
            id: data[0].id,
            _id: data[0]._id,
            orderId: data[0].orderId
          });
        } else if (data?.orders && Array.isArray(data.orders) && data.orders.length > 0) {
          console.log('First customer order:', data.orders[0]);
          console.log('Customer order ID fields:', {
            id: data.orders[0].id,
            _id: data.orders[0]._id,
            orderId: data.orders[0].orderId
          });
        }

        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data?.orders && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Failed to load shopping history:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
        return 'bg-blue-100 text-blue-800';
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order History</h1>
        <p className="text-gray-600">View all your orders regardless of status</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <div className="text-lg text-gray-600">Loading your orders...</div>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Orders Found</h3>
          <p className="text-gray-500">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, idx) => (
            <div key={order._id || order.id || idx} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Order #{idx + 1}
                    </h3>
                    <div className="relative group">
                      <span 
                        className="text-sm text-gray-700 font-mono bg-gray-50 border border-gray-200 px-2 py-0.5 rounded cursor-help"
                        title={getOrderId(order)}
                      >
                        {formatOrderId(getOrderId(order))}
                      </span>
                      <div className="absolute z-10 hidden group-hover:block bg-white p-2 border border-gray-200 rounded shadow-lg text-xs font-mono whitespace-nowrap">
                        {getOrderId(order) || 'N/A'}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 mt-1">
                    {order.address?.name || 'Customer'}
                  </p>
                  <p className="text-gray-600">
                    {order.address?.street || 'Address not available'}
                  </p>
                  {order.address?.phone && (
                    <p className="text-gray-600">📞 {order.address.phone}</p>
                  )}
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(order.status)}`}>
                    {order.status || 'UNKNOWN'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Order ID</p>
                  <div className="relative group">
                    <p 
                      className="font-medium font-mono text-sm cursor-help"
                      title={getOrderId(order)}
                    >
                      {formatOrderId(order._id || order.id, 12)}
                    </p>
                    <div className="absolute z-10 hidden group-hover:block bg-white p-2 border border-gray-200 rounded shadow-lg text-xs font-mono whitespace-nowrap">
                      {getOrderId(order) || 'N/A'}
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="font-medium">${order.totalAmount || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Items</p>
                  <p className="font-medium">
                    {order.items?.length || 0} item(s)
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Order Date</p>
                  <p className="font-medium">
                    {order.createdAt 
                      ? new Date(order.createdAt).toLocaleDateString()
                      : order.date 
                      ? new Date(order.date).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Items List */}
              {order.items && order.items.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-3 font-medium">Order Items:</p>
                  <div className="space-y-3">
                    {order.items.map((item, itemIndex) => (
                      <OrderItemCard 
                        key={itemIndex} 
                        item={item} 
                        index={itemIndex} 
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery Info */}
              {order.deliveryInfo && (
                <div className="mb-4 p-3 bg-blue-50 rounded">
                  <p className="text-sm font-medium text-blue-900 mb-1">Delivery Information</p>
                  {order.deliveryInfo.shipperName && (
                    <p className="text-sm text-blue-800">Shipper: {order.deliveryInfo.shipperName}</p>
                  )}
                  {order.deliveryInfo.shipperPhone && (
                    <p className="text-sm text-blue-800">Phone: {order.deliveryInfo.shipperPhone}</p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    Created: {order.createdAt 
                      ? new Date(order.createdAt).toLocaleString()
                      : order.date 
                      ? new Date(order.date).toLocaleString()
                      : 'N/A'}
                  </p>
                  {order.updatedAt && order.updatedAt !== order.createdAt && (
                    <p className="text-sm text-gray-500">
                      Updated: {new Date(order.updatedAt).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;