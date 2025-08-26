import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";
import ShipperTopBar from "../commons/shipper/ShipperTopBar.jsx";
import mockOrders from "../../data/mockOrders.js";  // make sure this path is correct

const ShipperMainLayout = () => {
  // Global state for all child pages
  const [orders, setOrders] = useState(
    mockOrders.map((o) => ({ ...o, status: "Pending" }))
  );

  // Update order status (Delivered / Canceled)
  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Top navigation bar */}
      <ShipperTopBar />

      <div className="flex flex-1">
        {/* Sidebar navigation */}
        <aside className="w-64 bg-white shadow-md p-4">
          <nav className="flex flex-col gap-3">
            <NavLink to="/shipper/main" className="px-3 py-2 rounded-lg hover:bg-gray-100">
              Active Orders
            </NavLink>
            <NavLink to="/shipper/history" className="px-3 py-2 rounded-lg hover:bg-gray-100">
              History
            </NavLink>
            <NavLink to="/shipper/account" className="px-3 py-2 rounded-lg hover:bg-gray-100">
              My Account
            </NavLink>
          </nav>
        </aside>

        {/* Main content area, child pages will render here */}
        <main className="flex-1 p-6">
          {/* Pass down orders and updateStatus to all child pages */}
          <Outlet context={{ orders, updateStatus }} />
        </main>
      </div>
    </div>
  );
};

export default ShipperMainLayout;
