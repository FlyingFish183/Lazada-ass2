// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice.js";
import { clearShipper } from "../../features/shipper/shipperSlice.js";
import { resetAll } from "../../../app/store.js";

const ShipperNavigationBar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearShipper());
        dispatch(resetAll());
        navigate("/shipper/log");
    };

    return (
        <div className="bg-[#000a4A] shadow-md border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo/Brand */}
                    <div className="flex items-center">
                        <h1 className="text-xl font-bold text-gray-300">📦 ShipperHub</h1>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex space-x-8">
                        <NavLink
                            to="/shipper/dashboard"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Dashboard
                        </NavLink>
                        <NavLink
                            to="/shipper/active-orders"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Active Orders
                        </NavLink>
                        <NavLink
                            to="/shipper/available-orders"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Available Orders
                        </NavLink>
                        <NavLink
                            to="/shipper/history"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Order History
                        </NavLink>
                        <NavLink
                            to="/shipper/account"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            My Account
                        </NavLink>
                    </nav>

                    {/* Logout Button */}
                    <div className="flex items-center">
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                        >
                            Logout
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button className="text-gray-300 hover:text-white">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShipperNavigationBar;
