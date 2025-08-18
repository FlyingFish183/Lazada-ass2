import { useState } from "react";
import { FaBars, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";

const TopNav = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-[#0f1111] text-gray-300">
            <div className="max-w-7xl mx-auto px-4 flex items-center h-12 relative">

                {/* Left side (desktop only) */}
                <div className="hidden lg:flex space-x-4 text-sm">
                    <a href="#" className="hover:text-white">Seller Center</a>
                    <span>|</span>
                    <a href="#" className="hover:text-white">Start Selling</a>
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
                    <a href="#" className="hover:text-white">Notifications</a>
                    <a href="#" className="hover:text-white">Help</a>
                    <a href="#" className="hover:text-white">Sign Up</a>
                    <a href="#" className="hover:text-white">Login</a>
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

            {/* Mobile menu with animation */}
            <div
                className={`
          lg:hidden bg-[#1a1c1f] text-gray-200 flex flex-col 
          overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? "max-h-96 p-4" : "max-h-0 p-0"}
        `}
            >
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Seller Center</a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Start Selling</a>
                <a href="#" className="hover:text-yellow-400 flex items-center gap-2 text-base sm:text-lg">
                    Follow us on Facebook  <FaFacebook />
                </a>
                <a href="#" className="hover:text-yellow-400 flex items-center gap-2 text-base sm:text-lg">
                   Follow us on Instagram  <FaInstagram />
                </a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Notifications</a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Help</a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Sign Up</a>
                <a href="#" className="hover:text-yellow-400 text-base sm:text-lg">Login</a>
            </div>
        </nav>
    );
};

export default TopNav;
