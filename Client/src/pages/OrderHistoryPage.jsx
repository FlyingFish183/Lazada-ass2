import React from "react";
import {useSelector} from "react-redux";

const OrderHistoryPage = () => {
    const orders = useSelector((state) => state.customer.shoppingHistory) || [];

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-xl font-semibold mb-4">Order History</h1>
            <div className="bg-white rounded-lg shadow">
                {orders.length === 0 ? (
                    <div className="p-4 text-sm text-gray-500">No past orders.</div>
                ) : (
                    <div className="divide-y">
                        {orders.map((o, idx) => (
                            <div key={idx} className="p-4 text-sm flex items-center justify-between">
                                <div>
                                    <div className="font-medium">Order #{o.id || idx + 1}</div>
                                    <div className="text-gray-600">{o.date || "—"}</div>
                                </div>
                                <div className="font-semibold">${Number(o.total || 0).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistoryPage;

