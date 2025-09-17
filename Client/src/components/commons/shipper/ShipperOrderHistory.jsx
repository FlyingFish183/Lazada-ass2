// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchOrderHistory } from "../../features/shipper/shipperThunk.js";
import OrderItemCard from "../OrderItemCard.jsx";

// Helper functions for order ID handling
const getOrderId = (order) => {
  if (!order) return '';
  // Check for orderId, id, and _id fields (backend returns orderId)
  const orderId = order.orderId || order.id || order._id;
  return orderId ? orderId.toString() : '';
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

const ShipperOrderHistory = () => {
    const dispatch = useDispatch();
    const shipperState = useSelector((state) => state.shipper);
    
    // Fetch order history when component mounts
    useEffect(() => {
        dispatch(fetchOrderHistory());
    }, [dispatch]);

    // Handle case where shipper state might be undefined
    if (!shipperState) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading shipper data...</div>
            </div>
        );
    }

    const { historyOrderList, status } = shipperState;
    
    // Debug: Log the first order to check its structure
    if (historyOrderList && historyOrderList.length > 0) {
        console.log('First order in history:', historyOrderList[0]);
        console.log('Order ID fields:', {
            id: historyOrderList[0].id,
            _id: historyOrderList[0]._id,
            orderId: historyOrderList[0].orderId
        });
    }

    if (status === "loading") {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading history...</div>
            </div>
        );
    }

    // Each delivered order earns $0.60
    const deliveryFeePerOrder = 0.60;
    const totalEarnings = (historyOrderList?.length || 0) * deliveryFeePerOrder;
    const totalDeliveries = historyOrderList?.length || 0;

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Order History</h1>
                <p className="text-gray-600">View your completed deliveries and earnings (${deliveryFeePerOrder.toFixed(2)} per delivery)</p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Deliveries</p>
                            <p className="text-2xl font-bold text-gray-900">{totalDeliveries}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-yellow-100">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Earnings</p>
                            <p className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</p>
                            <p className="text-xs text-gray-500">${deliveryFeePerOrder.toFixed(2)} per delivery</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Order History List */}
            <div className="bg-white rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-medium text-gray-900">Completed Orders</h2>
                </div>
                <div className="p-6">
                    {totalDeliveries === 0 ? (
                        <div className="text-center py-8">
                            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No Completed Orders</h3>
                            <p className="text-gray-500">Your completed deliveries will appear here.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {historyOrderList?.map((order) => (
                                <div key={order._id || order.id} className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900">
                                                {order.address?.name || 'Customer'}
                                            </h3>
                                            <p className="text-gray-600 text-sm">
                                                {order.address?.street || 'Address not available'}
                                            </p>
                                            {order.address?.phone && (
                                                <p className="text-gray-600 text-sm">📞 {order.address.phone}</p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                                DELIVERED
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
                                            <p className="text-sm text-gray-600">Delivery Fee</p>
                                            <p className="font-medium text-green-600">${deliveryFeePerOrder.toFixed(2)}</p>
                                        </div>
                                    </div>

                                    {/* Items List */}
                                    {order.items && order.items.length > 0 && (
                                        <div className="mb-4">
                                            <p className="text-sm text-gray-600 mb-3 font-medium">Order Items:</p>
                                            <div className="space-y-3">
                                                {order.items.map((item, index) => (
                                                    <OrderItemCard 
                                                        key={index} 
                                                        item={item} 
                                                        index={index} 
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

                                    <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                                        <div>
                                            <p>Created: {order.createdAt 
                                                ? new Date(order.createdAt).toLocaleDateString()
                                                : 'N/A'}</p>
                                        </div>
                                        <div>
                                            <p>Updated: {order.updatedAt 
                                                ? new Date(order.updatedAt).toLocaleDateString()
                                                : 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShipperOrderHistory;
