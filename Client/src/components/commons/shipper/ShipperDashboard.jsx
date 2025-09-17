// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useSelector } from "react-redux";

const ShipperDashboard = () => {
    const shipperState = useSelector((state) => state.shipper);
    
    // Handle case where shipper state might be undefined
    if (!shipperState) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading shipper data...</div>
            </div>
        );
    }

    const { 
        username, 
        currentResponsibleOrderList, 
        historyOrderList, 
        status 
    } = shipperState;

    if (status === "loading") {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading dashboard...</div>
            </div>
        );
    }

    const activeOrders = currentResponsibleOrderList?.length || 0;
    const completedOrders = historyOrderList?.length || 0;
    // Each delivered order earns $0.60
    const deliveryFeePerOrder = 0.60;
    const totalEarnings = (completedOrders * deliveryFeePerOrder) || 0;

    return (
        <div className="space-y-6">
            {/* Welcome Header */}
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome back, {username || "Shipper"}! 👋
                </h1>
                <p className="text-gray-600">
                    Here's your delivery overview for today.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-blue-100">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-6m-10 0H4" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{activeOrders}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Completed Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{completedOrders}</p>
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
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Active Orders */}
            <div className="bg-white rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-medium text-gray-900">Recent Active Orders</h2>
                </div>
                <div className="p-6">
                    {activeOrders === 0 ? (
                        <div className="text-center py-8">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-6m-10 0H4" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-500">No active orders at the moment</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {currentResponsibleOrderList?.slice(0, 3).map((order) => (
                                <div key={order._id || order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{order.address?.name || 'Customer'}</h3>
                                        <p className="text-sm text-gray-600">{order.address?.street || 'Address not available'}</p>
                                        <p className="text-sm text-gray-500">Items: {order.items?.length || 0} item(s)</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                            order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-800' :
                                            order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {order.status || 'SHIPPED'}
                                        </span>
                                        <p className="text-sm text-gray-500 mt-1">${deliveryFeePerOrder.toFixed(2)}</p>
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

export default ShipperDashboard;
