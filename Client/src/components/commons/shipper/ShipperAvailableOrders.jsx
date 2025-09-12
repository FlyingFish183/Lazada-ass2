// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchAvailableOrders, acceptOrderThunk } from "../../features/shipper/shipperThunk.js";

const ShipperAvailableOrders = () => {
    const dispatch = useDispatch();
    const shipperState = useSelector((state) => state.shipper);
    
    // Handle case where shipper state might be undefined
    if (!shipperState) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading shipper data...</div>
            </div>
        );
    }

    const { availableOrdersList, hub, status } = shipperState;

    // Fetch available orders when component mounts
    useEffect(() => {
        if (hub) {
            // Extract hub ID from hub string (assuming format like "HCMC Central Hub - Zone A")
            const hubId = hub.split(' - ')[0].replace(/\s+/g, '').toLowerCase();
            dispatch(fetchAvailableOrders(hubId));
        }
    }, [dispatch, hub]);

    const handleAcceptOrder = (orderId) => {
        dispatch(acceptOrderThunk(orderId));
    };

    if (status === "loading") {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading available orders...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Available Orders</h1>
                <p className="text-gray-600">Accept new delivery orders from your hub: {hub}</p>
            </div>

            {availableOrdersList?.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-6m-10 0H4" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Available Orders</h3>
                    <p className="text-gray-500">There are no pending orders available in your hub at the moment.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {availableOrdersList?.map((order) => (
                        <div key={order._id || order.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {order.address?.name || order.customerName || 'Customer'}
                                    </h3>
                                    <p className="text-gray-600 mt-1">
                                        {order.address?.street || order.customerAddress || 'Address not available'}
                                    </p>
                                    {order.address?.phone && (
                                        <p className="text-gray-600">📞 {order.address.phone}</p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                                        AVAILABLE
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-600">Order ID</p>
                                    <p className="font-medium">{order._id || order.id}</p>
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
                                    <p className="text-sm text-gray-600">Status</p>
                                    <p className="font-medium text-orange-600">
                                        {order.status || 'PENDING'}
                                    </p>
                                </div>
                            </div>

                            {/* Items List */}
                            {order.items && order.items.length > 0 && (
                                <div className="mb-4">
                                    <p className="text-sm text-gray-600 mb-2">Order Items:</p>
                                    <div className="space-y-2">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                                <span className="text-sm">Product ID: {item.productId}</span>
                                                <span className="text-sm text-gray-600">
                                                    Qty: {item.quantity} × ${item.price}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Created: {new Date(order.createdAt || order.orderDate).toLocaleString()}
                                    </p>
                                </div>

                                <button
                                    onClick={() => handleAcceptOrder(order._id || order.id)}
                                    className="px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
                                >
                                    Accept Order
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ShipperAvailableOrders;
