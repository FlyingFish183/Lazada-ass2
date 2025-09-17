// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { FaSearch } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "../features/products/productSlice.js";
import CartIcon from "./CardIcon.jsx";

const SearchBar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleSearch = () => {
        if (!query.trim()) return;

        dispatch(setSearchQuery(query));
        navigate(`/search?q=${encodeURIComponent(query)}`);
    };

    return (
        <div className="bg-[#000a4A] text-gray-300">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center ">
                {/* Logo */}
                <img
                    className="w-34 h-16 object-contain hover:scale-105 transition-transform duration-200"
                    src="https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png"
                    alt="Logo"
                    onClick={() => navigate("/")}
                />

                {/* Search Bar */}
                <div className="flex-1 mx-6 relative min-w-[100px] max-w-2xl lg:mr-4 lg:ml-54 m-1">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search in Team6-Rmit"
                        className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-700"
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                    <button
                        onClick={handleSearch}
                        className="absolute right-[1px] top-1/2 transform -translate-y-1/2 bg-blue-900 px-3 py-[12px] flex items-center justify-center rounded-r-sm hover:bg-blue-700"
                    >
                        <FaSearch className="text-white" />
                    </button>
                </div>

                {/* Cart Icon */}
                <CartIcon />
            </div>
        </div>
    );
};

export default SearchBar;
