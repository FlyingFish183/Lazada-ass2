// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useOutletContext, useNavigate } from "react-router-dom";

const ShipperHistoryPage = () => {
  const { orders } = useOutletContext();
  const navigate = useNavigate();

  const historyOrders = orders.filter(
    (o) => o.status === "Delivered" || o.status === "Canceled"
  );

  if (historyOrders.length === 0) {
    return <p className="text-gray-500">No history yet.</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-[#000a4A]">Order History</h1>

      <div className="grid gap-4">
        {historyOrders.map((order) => (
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
                      : "text-red-600 font-medium"
                  }
                >
                  {order.status}
                </span>
              </p>
            </div>

            {/* Action: View Details */}
            <div className="flex gap-2">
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

export default ShipperHistoryPage;
