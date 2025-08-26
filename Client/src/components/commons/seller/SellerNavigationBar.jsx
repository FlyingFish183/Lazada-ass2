import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice.js";
import { clearSeller } from "../../features/shop/shopInforSlice.js";
import { resetAll } from "../../../app/store.js";

const SellerNavigationBar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearSeller());
        dispatch(resetAll());
        navigate("/seller/login");
    };

    return (
        <div className="bg-[#000a4A] shadow-md border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo/Brand */}
                    <div className="flex items-center">
                        <h1 className="text-xl font-bold text-gray-300">🏪 Seller Center</h1>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex space-x-8">
                        <NavLink
                            to="/seller/dashboard"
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
                            to="/seller/products"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            My Products
                        </NavLink>
                        <NavLink
                            to="/seller/orders"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Orders
                        </NavLink>
                        <NavLink
                            to="/seller/analytics"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Analytics
                        </NavLink>
                        <NavLink
                            to="/seller/profile"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                                }`
                            }
                        >
                            Profile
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

export default SellerNavigationBar;
