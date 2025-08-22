import { useState } from "react";
import { FaBars, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { showSignIn } from '../features/model/signInSlice';
import { showSignUp } from '../features/model/signUpSlice';
import {Link} from "react-router-dom";

const TopNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();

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
                            <p className="text-center text-gray-500">Login to view notifications </p>
                            <div className="flex flex-row gap-2 w-full">
                                <button onClick={() => dispatch(showSignUp())} className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors">
                                    Sign up
                                </button>
                                <button onClick={() => dispatch(showSignIn())} className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors">
                                    Log in
                                </button>
                            </div>
                        </div>
                    </a>
                    <a href="#" className="hover:text-white">Help</a>
                    <a href="#" onClick={() => dispatch(showSignUp())} className="hover:text-white cursor-pointer">
                        Sign Up
                    </a>
                    <a href="#" onClick={() => dispatch(showSignIn())} className="hover:text-white cursor-pointer">
                        Login
                    </a>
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
                <a onClick={() => dispatch(showSignUp())} className="hover:text-yellow-400 text-base sm:text-lg cursor-pointer">
                    Sign Up
                </a>
                <a onClick={() => dispatch(showSignIn())} className="hover:text-yellow-400 text-base sm:text-lg cursor-pointer">
                    Login
                </a>
            </div>

        </nav>
    );
};

export default TopNav;