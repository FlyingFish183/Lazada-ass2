import { useRef, useState } from "react";
import { FaBars, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { showSignIn } from "../features/model/signInSlice";
import { showSignUp } from "../features/model/signUpSlice";
import { Link } from "react-router-dom";
import { clearCustomer } from "../features/customer/customerSlice.js";
import { logout } from "../features/auth/authSlice.js";
import { resetAll } from "../../app/store";

const TopNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const hideTimerRef = useRef(null);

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
    const { user, role } = useSelector((state) => state.auth); // ✅ get user + role
    const { username } = useSelector((state) => state.customer); // ✅ get user + role

    return (
        <nav className="bg-[#000a4A] text-gray-300 relative">
            <div className="max-w-7xl mx-auto px-4 flex items-center h-10 relative">
                {/* Left side (desktop only) */}
                <div className="hidden lg:flex space-x-4 text-sm">
                    <Link className="hover:text-white" to="/seller/log">Seller Center</Link>
                    <span>|</span>
                    <Link className="hover:text-white" to="/shipper/log">Shipping Center</Link>
                    <span>|</span>
                    <span>Follow us on</span>
                    <a href="#" className="hover:text-white"><FaFacebook className="inline" /></a>
                    <a href="#" className="hover:text-white"><FaInstagram className="inline" /></a>
                </div>

                {/* Center highlight */}
                <div className="flex-1 flex justify-center">
                    <div className="text-yellow-400 font-medium text-xs sm:text-sm md:text-base lg:text-lg text-center">
                        Get 25% OFF on your first order.
                    </div>
                </div>

                {/* Right side (desktop only) */}
                <div className="hidden lg:flex space-x-4 items-center text-sm">
                    <a href="#" className="relative group hover:text-white inline-block">
                        <div>Notifications</div>
                        <div
                            className="absolute right-5 w-64 h-[220px] p-4 bg-white text-gray-700 text-sm rounded-md
                             shadow-lg opacity-0 translate-y-4 scale-95 transform transition-all duration-300 ease-out
                              group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 z-50 flex flex-col
                              justify-center items-center pointer-events-none"
                        >
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLyduGucMG_RcKIMIXXbYRjXuxfpKYjeAVnQ&s"
                                alt="notification"
                                className="h-[100px] object-contain mb-2"
                            />
                            <p className="text-center text-gray-500">
                                {user && role === "customer"
                                    ? "No new notifications"
                                    : "Login to view notifications"}
                            </p>
                            {!user && (
                                <div className="flex flex-row gap-2 w-full">
                                    <button
                                        onClick={() => dispatch(showSignUp())}
                                        className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors"
                                    >
                                        Sign up
                                    </button>
                                    <button
                                        onClick={() => dispatch(showSignIn())}
                                        className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors"
                                    >
                                        Log in
                                    </button>
                                </div>
                            )}
                        </div>
                    </a>
                    <a href="#" className="hover:text-white">Help</a>

                    {/* ✅ Show username if logged in, otherwise show auth buttons */}
                    {user && role === "customer" ? (
                        <div
                            className="relative"
                            onMouseEnter={openMenu}
                            onMouseLeave={scheduleCloseMenu}
                        >
                            <span className="text-yellow-300 font-semibold cursor-pointer">{username}</span>
                            {showUserMenu && (
                                <div
                                    className="absolute right-0 mt-2 w-56 bg-white text-gray-700 rounded-md shadow-lg z-50"
                                    onMouseEnter={openMenu}
                                    onMouseLeave={scheduleCloseMenu}
                                >
                                    <Link
                                        to="/customer/profile"
                                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                                    >
                                        View My Profile
                                    </Link>
                                    <Link
                                        to="/customer/shoppingcart"
                                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                                    >
                                        View My Cart
                                    </Link>
                                    <Link
                                        to="/customer/history"
                                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                                    >
                                        View History Order
                                    </Link>
                                    <button
                                        onClick={() => { dispatch(logout()); dispatch(clearCustomer()); dispatch(resetAll()); }}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                    >
                                        Log out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <a
                                href="#"
                                onClick={() => dispatch(showSignUp())}
                                className="hover:text-white cursor-pointer"
                            >
                                Sign Up
                            </a>
                            <a
                                href="#"
                                onClick={() => dispatch(showSignIn())}
                                className="hover:text-white cursor-pointer"
                            >
                                Login
                            </a>
                        </>
                    )}
                </div>

                {/* Mobile Hamburger */}
                <div className="absolute right-4 lg:hidden">
                    <button
                        className="text-gray-300 text-2xl sm:text-3xl"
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
                    lg:hidden absolute top-10 left-0 w-full 
                    bg-[#1a1c1f]/80 text-gray-200 flex flex-col z-50
                    transition-all duration-500 ease-in-out 
                    ${isOpen ? "max-h-96 p-4 opacity-100" : "max-h-0 p-0 opacity-0"}
                `}
            >
                <Link className="hover:text-yellow-400 text-base sm:text-lg" to="/seller/log">Seller Center</Link>
                <Link className="hover:text-yellow-400 text-base sm:text-lg" to="/shipper/log">Shipping Center</Link>
                <a href="#" className="hover:text-yellow-400 flex items-center gap-2 text-base sm:text-lg">
                    Follow us on Facebook <FaFacebook />
                </a>
                <a href="#" className="hover:text-yellow-400 flex items-center gap-2 text-base sm:text-lg">
                    Follow us on Instagram <FaInstagram />
                </a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Notifications</a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Help</a>

                {/* ✅ Mobile: show username if logged in */}
                {user && role === "customer" ? (
                    <div className="flex flex-col gap-2">
                        <Link className="hover:text-yellow-400 text-base sm:text-lg" to="/customer/profile">View My Profile</Link>
                        <Link className="hover:text-yellow-400 text-base sm:text-lg" to="/customer/shoppingcart">View My Cart</Link>
                        <Link className="hover:text-yellow-400 text-base sm:text-lg" to="/customer/history">View History Order</Link>
                        <button onClick={() => { dispatch(logout()); dispatch(clearCustomer()); dispatch(resetAll()); }} className="text-left hover:text-yellow-400 text-base sm:text-lg text-red-300">Log out</button>
                    </div>
                ) : (
                    <>
                        <a
                            onClick={() => dispatch(showSignUp())}
                            className="hover:text-yellow-400 text-base sm:text-lg cursor-pointer"
                        >
                            Sign Up
                        </a>
                        <a
                            onClick={() => dispatch(showSignIn())}
                            className="hover:text-yellow-400 text-base sm:text-lg cursor-pointer"
                        >
                            Login
                        </a>
                    </>
                )}
            </div>
        </nav>
    );
};

export default TopNav;
