import React from 'react';
import { FaStar, FaComments, FaClock, FaUserFriends, FaStore } from 'react-icons/fa';
import { useDispatch } from "react-redux";
import { showGuessNotice } from "../../features/model/guessNoticeSlice.js";

const ShopInfo = ({ shop, status }) => {
    const dispatch = useDispatch();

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

    const handleGuessClick = () => {
        dispatch(showGuessNotice());
    };

    return (
        <div className="w-full bg-white p-2 rounded-sm shadow-md mb-2">
            {/* Responsive layout: stack on mobile, side-by-side on md+ */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                {/* LEFT: Avatar + Info + Buttons */}
                <div className="flex-1/4 flex flex-col gap-4 w-full">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center justify-center">
                            <img
                                className="rounded-[50%] h-14 w-14 mt-4"
                                src="https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png"
                                alt="shopimage"
                            />
                            <span className="text-sm text-gray-600 mt-1">
                                Products: {shop?.products || "402"}
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <h3 className="text-lg font-bold text-gray-800">{shop.name}</h3>
                            <p className="text-sm text-gray-500">Active 15 minutes ago</p>
                            {/* Buttons responsive */}
                            <div className="flex flex-col sm:flex-row gap-2">
                                <button
                                    onClick={handleGuessClick}
                                    className="bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 flex items-center justify-center gap-1 text-sm"
                                >
                                    <FaComments className="text-xs" /> Chat
                                </button>
                                <button
                                    onClick={handleGuessClick}
                                    className="bg-gray-200 text-gray-800 px-3 py-1.5 rounded-md hover:bg-gray-300 flex items-center justify-center gap-1 text-sm"
                                >
                                    <FaStore className="text-xs" /> Shop
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-600 flex-3/4 w-full">
                    <div className="flex items-center gap-2">
                        <FaStar className="text-yellow-500" />
                        <span>Ratings: {shop?.ratings || "4.8"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaComments className="text-blue-500" />
                        <span>Response Rate: {shop?.responseRate || "98%"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaClock className="text-green-500" />
                        <span>Response Time: {shop?.responseTime || "1h"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaUserFriends className="text-purple-500" />
                        <span>Followers: {shop?.followers || "20k"}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                        <span>Joined: {shop?.joined || "2021"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopInfo;
