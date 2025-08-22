import { useState } from "react";
import { useNavigate } from "react-router-dom";
import mockOrders from "../data/mockOrders.js";

const ShipperMainPage = () => {
  // Add status
  const [orders, setOrders] = useState(
    mockOrders.map((o) => ({ ...o, status: "Pending" }))
  );
  const navigate = useNavigate();

  // update status
  const updateStatus = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-[#000a4A]">Active Orders</h1>

      <div className="grid gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow p-4 flex justify-between items-center hover:shadow-lg transition"
          >
            <div>
              <h2 className="font-semibold text-lg">{order.customer}</h2>
              <p className="text-sm text-gray-600">{order.address}</p>
              <p className="text-sm text-gray-600">
                Total: {order.total.toLocaleString()} VND
              </p>
              <p className="text-sm">
                Status:{" "}
                <span
                  className={
                    order.status === "Delivered"
                      ? "text-green-600 font-medium"
                      : order.status === "Canceled"
                      ? "text-red-600 font-medium"
                      : "text-yellow-600 font-medium"
                  }
                >
                  {order.status}
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => updateStatus(order.id, "Delivered")}
                className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Deliver
              </button>
              <button
                onClick={() => updateStatus(order.id, "Canceled")}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => navigate(`/shipper/order/${order.id}`)}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShipperMainPage;
