// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useSelector, useDispatch } from "react-redux";
import { updateOrderStatus } from "../../features/shipper/shipperThunk.js";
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

    const handleStatusUpdate = (orderId, newStatus) => {
        dispatch(updateOrderStatus({
            token: "dummy-token",
            orderId,
            status: newStatus
        }));

        // If delivered, move to history
        if (newStatus === "delivered") {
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
                        <div key={order.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{order.customerName}</h3>
                                    <p className="text-gray-600 mt-1">{order.customerAddress}</p>
                                    {order.customerPhone && (
                                        <p className="text-gray-600">📞 {order.customerPhone}</p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                                        order.priority === 'high' ? 'bg-red-100 text-red-800' :
                                        order.priority === 'normal' ? 'bg-blue-100 text-blue-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {order.priority?.toUpperCase() || 'NORMAL'} PRIORITY
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-600">Product</p>
                                    <p className="font-medium">{order.product}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Order Value</p>
                                    <p className="font-medium">${order.orderValue}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Distance</p>
                                    <p className="font-medium">{order.distance}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Delivery Fee</p>
                                    <p className="font-medium text-green-600">${order.deliveryFee}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                        order.status === 'picked_up' ? 'bg-blue-100 text-blue-800' :
                                        order.status === 'in_transit' ? 'bg-yellow-100 text-yellow-800' :
                                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {order.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                    {order.estimatedDelivery && (
                                        <p className="text-sm text-gray-500 mt-1">
                                            ETA: {new Date(order.estimatedDelivery).toLocaleTimeString()}
                                        </p>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    {order.status === 'assigned' && (
                                        <button
                                            onClick={() => handleStatusUpdate(order.id, 'picked_up')}
                                            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                                        >
                                            Pick Up
                                        </button>
                                    )}
                                    {order.status === 'picked_up' && (
                                        <button
                                            onClick={() => handleStatusUpdate(order.id, 'in_transit')}
                                            className="px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-md hover:bg-yellow-700 transition-colors"
                                        >
                                            In Transit
                                        </button>
                                    )}
                                    {order.status === 'in_transit' && (
                                        <button
                                            onClick={() => handleStatusUpdate(order.id, 'delivered')}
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
