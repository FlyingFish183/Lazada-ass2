// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useEffect, useState } from 'react';

const BASE_URL = "http://localhost:5000";

export default function SellerOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        const fetchOrders = async () => {
            try {
                const res = await fetch(`${BASE_URL}/seller/orders`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.error || 'Failed to load orders');
                setOrders(data.orders || []);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="p-4">Loading...</div>;
    if (error) return <div className="p-4 text-red-600">{error}</div>;

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Orders for Your Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.map(order => (
                    <div key={order._id} className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="font-medium">#{order._id.slice(-6)}</div>
                            <div className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</div>
                        </div>
                        <div className="text-sm mb-2">Status: <span className="font-medium">{order.status}</span></div>
                        <div className="space-y-2">
                            {(order.items || []).filter(it => it.productId && it.productId.sellerId).map((it, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <img src={it.productId.img?.[0]?.url} alt={it.productId.name} className="w-12 h-12 object-cover rounded" />
                                    <div className="flex-1 min-w-0">
                                        <div className="truncate font-medium">{it.productId.name}</div>
                                        <div className="text-xs text-gray-500">Qty: {it.quantity} • ${it.price}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 text-right font-semibold">Total: ${order.totalAmount}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
