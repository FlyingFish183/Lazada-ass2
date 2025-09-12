// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchCurrentOrders, updateOrderStatus } from "../../features/shipper/shipperThunk.js";
import { completeOrder } from "../../features/shipper/shipperSlice.js";

const ShipperActiveOrders = () => {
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

    const { currentResponsibleOrderList, status } = shipperState;

    // Fetch current orders when component mounts
    useEffect(() => {
        dispatch(fetchCurrentOrders());
    }, [dispatch]);

    const handleStatusUpdate = (orderId, newStatus) => {
        dispatch(updateOrderStatus({
            orderId,
            status: newStatus
        }));

        // If delivered, move to history
        if (newStatus === "DELIVERED") {
            dispatch(completeOrder({ orderId }));
        }
    };

    if (status === "loading") {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading orders...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Active Orders</h1>
                <p className="text-gray-600">Manage your current delivery assignments</p>
            </div>

            {currentResponsibleOrderList?.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-6m-10 0H4" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Orders</h3>
                    <p className="text-gray-500">You don't have any active delivery orders at the moment.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {currentResponsibleOrderList?.map((order) => (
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
                                    <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                                        ACTIVE ORDER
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
                                    <p className="font-medium text-blue-600">
                                        {order.status || 'SHIPPED'}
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
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                        order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-800' :
                                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {order.status || 'SHIPPED'}
                                    </span>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Created: {new Date(order.createdAt || order.orderDate).toLocaleString()}
                                    </p>
                                </div>

                                <div className="flex space-x-2">
                                    {order.status === 'SHIPPED' && (
                                        <button
                                            onClick={() => handleStatusUpdate(order._id || order.id, 'DELIVERED')}
                                            className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
                                        >
                                            Mark Delivered
                                        </button>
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

export default ShipperActiveOrders;
