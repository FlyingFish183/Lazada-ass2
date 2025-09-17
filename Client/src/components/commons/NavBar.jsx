// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useRef, useState } from "react";
import { FaBars, FaFacebook, FaInstagram, FaTimes, FaUser, FaShoppingCart, FaHistory, FaSignOutAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { showSignIn } from "../features/model/signInSlice";
import { showSignUp } from "../features/model/signUpSlice";
import { Link, NavLink } from "react-router-dom";
import { clearCustomer } from "../features/customer/customerSlice.js";
import { useLogout } from "../features/auth/useLogout.js";
import { resetAll } from "../../app/store";

const TopNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const hideTimerRef = useRef(null);
    const { logout } = useLogout();

    const openMenu = () => {
        if (hideTimerRef.current) {
            clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
        }
        setShowUserMenu(true);
    };

    const scheduleCloseMenu = () => {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => {
            setShowUserMenu(false);
            hideTimerRef.current = null;
        }, 100); // 1s grace period after mouse leaves
    };
    const { user, role } = useSelector((state) => state.auth); // get user + role
    const { username, img } = useSelector((state) => state.customer); // get user + role + profile image

    return (
        <nav className="bg-[#000a4A] text-gray-300 relative shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-12">
                    {/* Left side (desktop only) */}
                    <div className="hidden lg:flex items-center space-x-6 text-sm">
                        <Link 
                            className="hover:text-white transition-colors duration-200 font-medium" 
                            to="/seller/log"
                        >
                            Seller Center
                        </Link>
                        <div className="w-px h-4 bg-gray-500"></div>
                        <Link 
                            className="hover:text-white transition-colors duration-200 font-medium" 
                            to="/shipper/log"
                        >
                            Shipping Center
                        </Link>
                        <div className="w-px h-4 bg-gray-500"></div>
                        <Link 
                            className="hover:text-white transition-colors duration-200 font-medium" 
                            to="/about"
                        >
                            About Us
                        </Link>
                        <div className="w-px h-4 bg-gray-500"></div>
                        <div className="flex items-center space-x-2">
                            <span className="text-gray-400">Follow us on</span>
                            <a 
                                href="#" 
                                className="hover:text-white transition-colors duration-200 p-1 rounded-full hover:bg-white/10"
                                aria-label="Facebook"
                            >
                                <FaFacebook className="w-4 h-4" />
                            </a>
                            <a 
                                href="#" 
                                className="hover:text-white transition-colors duration-200 p-1 rounded-full hover:bg-white/10"
                                aria-label="Instagram"
                            >
                                <FaInstagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Right side (desktop only) */}
                    <div className="hidden lg:flex items-center space-x-6 text-sm">
                        <Link 
                            to="/help" 
                            className="hover:text-white transition-colors duration-200 font-medium"
                        >
                            Help
                        </Link>

                        {/* ✅ Show username if logged in, otherwise show auth buttons */}
                        {user && role === "customer" ? (
                            <div
                                className="relative"
                                onMouseEnter={openMenu}
                                onMouseLeave={scheduleCloseMenu}
                            >
                                <div className="flex items-center space-x-2 cursor-pointer group">
                                    <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
                                        {img ? (
                                            <img 
                                                src={img} 
                                                alt="Profile" 
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div className={`w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center ${img ? 'hidden' : 'flex'}`}>
                                            <FaUser className="w-4 h-4 text-white" />
                                        </div>
                                    </div>
                                    <span className="text-yellow-300 font-semibold group-hover:text-white transition-colors duration-200">
                                        {username}
                                    </span>
                                </div>
                                {showUserMenu && (
                                    <div
                                        className="absolute right-0 mt-2 w-64 bg-white text-gray-700 rounded-lg shadow-xl z-50 border border-gray-200 overflow-hidden"
                                        onMouseEnter={openMenu}
                                        onMouseLeave={scheduleCloseMenu}
                                    >
                                        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                                            <p className="text-sm font-medium text-gray-900">Welcome back!</p>
                                            <p className="text-xs text-gray-500">{username}</p>
                                        </div>
                                        <Link
                                            to="/customer/profile"
                                            className="flex items-center px-4 py-3 text-sm hover:bg-gray-100 transition-colors duration-200"
                                        >
                                            <FaUser className="w-4 h-4 mr-3 text-gray-500" />
                                            View My Profile
                                        </Link>
                                        <Link
                                            to="/customer/shoppingcart"
                                            className="flex items-center px-4 py-3 text-sm hover:bg-gray-100 transition-colors duration-200"
                                        >
                                            <FaShoppingCart className="w-4 h-4 mr-3 text-gray-500" />
                                            View My Cart
                                        </Link>
                                        <Link
                                            to="/customer/history"
                                            className="flex items-center px-4 py-3 text-sm hover:bg-gray-100 transition-colors duration-200"
                                        >
                                            <FaHistory className="w-4 h-4 mr-3 text-gray-500" />
                                            View Order History
                                        </Link>
                                        <div className="border-t border-gray-200">
                                            <button
                                                onClick={logout}
                                                className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                                            >
                                                <FaSignOutAlt className="w-4 h-4 mr-3" />
                                                Log out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => dispatch(showSignUp())}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                                >
                                    Sign Up
                                </button>
                                <button
                                    onClick={() => dispatch(showSignIn())}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                                >
                                    Login
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="lg:hidden">
                        <button
                            className="text-gray-300 hover:text-white text-2xl sm:text-3xl transition-colors duration-200 p-2 rounded-lg hover:bg-white/10"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu overlay */}
                <div
                    className={`
                        lg:hidden absolute top-12 left-0 w-full 
                        bg-[#000a4A] text-gray-200 flex flex-col z-50
                        transition-all duration-300 ease-in-out shadow-xl
                        ${isOpen ? "max-h-screen p-6 opacity-100" : "max-h-0 p-0 opacity-0"}
                    `}
                >
                    <div className="space-y-4">
                        <Link 
                            className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                            to="/seller/log"
                        >
                            <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                            Seller Center
                        </Link>
                        <Link 
                            className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                            to="/shipper/log"
                        >
                            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                            Shipping Center
                        </Link>
                        <Link 
                            className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                            to="/about"
                        >
                            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                            About Us
                        </Link>
                        <div className="border-t border-gray-600 my-4"></div>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-400 text-sm">Follow us on</span>
                            <a 
                                href="#" 
                                className="hover:text-yellow-400 transition-colors duration-200 p-2 rounded-full hover:bg-white/10"
                                aria-label="Facebook"
                            >
                                <FaFacebook className="w-5 h-5" />
                            </a>
                            <a 
                                href="#" 
                                className="hover:text-yellow-400 transition-colors duration-200 p-2 rounded-full hover:bg-white/10"
                                aria-label="Instagram"
                            >
                                <FaInstagram className="w-5 h-5" />
                            </a>
                        </div>
                        <Link 
                            to="/help" 
                            className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10"
                        >
                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                            Help
                        </Link>

                        {/* ✅ Mobile: show username if logged in */}
                        {user && role === "customer" ? (
                            <div className="border-t border-gray-600 pt-4 mt-4">
                                <div className="flex items-center space-x-3 mb-4 px-3">
                                    <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
                                        {img ? (
                                            <img 
                                                src={img} 
                                                alt="Profile" 
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div className={`w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center ${img ? 'hidden' : 'flex'}`}>
                                            <FaUser className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-yellow-300 font-semibold">{username}</p>
                                        <p className="text-gray-400 text-sm">Welcome back!</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Link 
                                        className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                                        to="/customer/profile"
                                    >
                                        <FaUser className="w-4 h-4" />
                                        View My Profile
                                    </Link>
                                    <Link 
                                        className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                                        to="/customer/shoppingcart"
                                    >
                                        <FaShoppingCart className="w-4 h-4" />
                                        View My Cart
                                    </Link>
                                    <Link 
                                        className="flex items-center space-x-3 hover:text-yellow-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/10" 
                                        to="/customer/history"
                                    >
                                        <FaHistory className="w-4 h-4" />
                                        View History Order
                                    </Link>
                                    <button 
                                        onClick={logout} 
                                        className="flex items-center space-x-3 w-full text-left hover:text-red-400 text-base sm:text-lg transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-red-500/10"
                                    >
                                        <FaSignOutAlt className="w-4 h-4" />
                                        Log out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="border-t border-gray-600 pt-4 mt-4 space-y-3">
                                <button
                                    onClick={() => dispatch(showSignUp())}
                                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-base font-medium transition-colors duration-200"
                                >
                                    Sign Up
                                </button>
                                <button
                                    onClick={() => dispatch(showSignIn())}
                                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg text-base font-medium transition-colors duration-200"
                                >
                                    Login
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default TopNav;
