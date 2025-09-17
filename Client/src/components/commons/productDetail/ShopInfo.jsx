// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from 'react';
import { FaStar, FaComments, FaClock, FaUserFriends, FaStore } from 'react-icons/fa';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { showGuessNotice } from "../../features/model/guessNoticeSlice.js";

const ShopInfo = ({ shop, status }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Handle loading state (show skeleton loader instead of plain text)
    if (status === "loading") {
        return (
            <div className="w-full bg-white p-4 rounded-sm shadow-md mb-2 animate-pulse">
                <div className="flex items-center gap-4">
                    <div className="rounded-full bg-gray-300 h-14 w-14"></div>
                    <div className="flex flex-col gap-2">
                        <div className="h-4 w-32 bg-gray-300 rounded"></div>
                        <div className="h-3 w-20 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    // Handle error state
    if (status === "failed") {
        return (
            <div className="text-center py-10 text-red-500">
                Failed to load shop info.
            </div>
        );
    }

    // Handle case when shop is still null/undefined
    if (!shop) {
        return (
            <div className="text-center py-6 text-gray-500">
                No shop info available.
            </div>
        );
    }

    const handleShopClick = () => {
        if (shop?.id) {
            navigate(`/shop/${shop.id}`);
        } else {
            dispatch(showGuessNotice());
        }
    };

    return (
        <div className="w-full bg-white p-4 rounded-sm shadow-md mb-2">
            <div className="flex items-center gap-4">
                {/* Shop Avatar */}
                <div className="flex flex-col items-center">
                    <img
                        className="rounded-full h-14 w-14"
                        src="https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png"
                        alt="shop logo"
                    />
                    <span className="text-sm text-gray-600 mt-1">
                        Products: {shop?.products || 0}
                    </span>
                </div>

                {/* Shop Info */}
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-gray-800">{shop.name}</h3>
                        <div className="flex items-center gap-1">
                            <FaStar className="text-yellow-500 text-sm" />
                            <span className="text-sm text-gray-600">Ratings: {shop?.ratings || "4.8"}</span>
                        </div>
                    </div>
                    
                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-3">
                        {shop?.businessDescription || "No description available"}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                       
                        <button
                            onClick={handleShopClick}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 flex items-center gap-2 text-sm"
                        >
                            <FaStore className="text-xs" /> Shop
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopInfo;
