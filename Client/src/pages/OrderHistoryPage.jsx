// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useEffect, useState } from "react";
import { fetchShoppingHistoryAPI } from "../components/features/customer/customerAPI.js";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await fetchShoppingHistoryAPI(token);
        console.log("Shopping history API returned:", data);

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

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold mb-4">Order History</h1>
      <div className="bg-white rounded-lg shadow">
        {loading ? (
          <div className="p-4 text-sm text-gray-500">Loading...</div>
        ) : orders.length === 0 ? (
          <div className="p-4 text-sm text-gray-500">No past orders.</div>
        ) : (
          <div className="divide-y">
            {orders.map((o, idx) => (
              <div
                key={o.id || idx}
                className="p-4 text-sm flex items-center justify-between"
              >
                <div>
                  <div className="font-medium">Order #{o.id || idx + 1}</div>
                  <div className="text-gray-600">
                    {o.date
                      ? new Date(o.date).toLocaleDateString()
                      : "—"}
                  </div>
                </div>
                <div className="font-semibold">
                  ${Number(o.total || 0).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;