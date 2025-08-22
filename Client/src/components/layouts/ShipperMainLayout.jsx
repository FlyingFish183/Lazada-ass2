import { Outlet, NavLink } from "react-router-dom";
import ShipperTopBar from "../commons/shipper/ShipperTopBar.jsx";

const ShipperMainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Top Bar */}
      <ShipperTopBar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-4">
          <nav className="flex flex-col gap-3">
            <NavLink to="/shipper/main" className="px-3 py-2 rounded-lg hover:bg-gray-100">Active Orders</NavLink>
            <NavLink to="/shipper/history" className="px-3 py-2 rounded-lg hover:bg-gray-100">History</NavLink>
            <NavLink to="/shipper/account" className="px-3 py-2 rounded-lg hover:bg-gray-100">My Account</NavLink>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ShipperMainLayout;
