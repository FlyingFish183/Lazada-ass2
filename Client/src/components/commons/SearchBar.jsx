import { FaSearch } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "../features/products/productSlice.js";
import {showSignUp} from "../features/model/signUpSlice.js";
import {showSignIn} from "../features/model/signInSlice.js";
const SearchBar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const handleSearch = () => {
        if (!query.trim()) return;

        // 1. Dispatch redux thunk to fetch products
        dispatch(setSearchQuery(query));

        // 2. Redirect to customer page
        navigate("/customer");
    };
    return (
        <div className="bg-[#000a4A] text-gray-300">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center ">

                {/* Logo */}
                <img
                    className="w-34 h-16 object-contain hover:scale-105 transition-transform duration-200"
                    src ="https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png"
                    alt="Logo"
                    onClick = {() => {navigate("/") }}
                />

                {/* Search Bar */}
                <div className="flex-1 mx-6 relative min-w-[100px] max-w-2xl lg:mr-4 lg:ml-54 m-1">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search in Lazada"
                        className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-700"
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()} // 🔹 Trigger on Enter
                    />
                    <button
                        onClick={handleSearch} // 🔹 Trigger on button click
                        className="absolute right-[1px] top-1/2 transform -translate-y-1/2 bg-blue-900 px-3 py-[12px] flex items-center justify-center rounded-r-sm hover:bg-blue-700"
                    >
                        <FaSearch className="text-white" />

                    </button>
                </div>

                {/* Cart Icon */}
                <button className="text-white text-2xl hover:text-blue-700 ml-4 relative group inline-block">

                    <LuShoppingCart />
                    <div
                        className="absolute right-5 w-64 h-[220px] p-4 bg-white text-gray-700 text-sm rounded-md
                             shadow-lg opacity-0 translate-y-4 scale-95 transform transition-all duration-300 ease-out
                              group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 z-50 flex flex-col
                              justify-center items-center pointer-events-none"
                    >
                        <img
                            src="https://cdn-icons-png.freepik.com/512/7835/7835563.png"
                            alt="notification"
                            className="h-[100px] object-contain mb-2"
                        />
                        <p className="text-center text-gray-500"> No products yet </p>

                    </div>
                </button>

            </div>
        </div>
    );
};

export default SearchBar;
