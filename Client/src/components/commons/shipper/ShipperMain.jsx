// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useNavigate, useOutletContext } from "react-router-dom";

const ShipperMainPage = () => {
  // Get shared orders and updateStatus from ShipperMainLayout
  const { orders, updateStatus } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div>
      {/* Page title */}
      <h1 className="text-2xl font-bold mb-6 text-[#000a4A]">Active Orders</h1>

      {/* Order list */}
      <div className="grid gap-4">
        {orders
          .filter((o) => o.status === "Pending") // show only pending orders here
          .map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow p-4 flex justify-between items-center hover:shadow-lg transition"
            >
              {/* Order info */}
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

              {/* Action buttons */}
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
