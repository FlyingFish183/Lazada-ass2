// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const PanelSection = () => {
    const banners = [
        "https://img.lazcdn.com/us/domino/57a95831-8c63-46d2-b451-7057f298c6ab_VN-1976-688.jpg_2200x2200q80.jpg",
        "https://img.lazcdn.com/us/domino/f9f48f92-5884-4d4e-8aed-87e10da1311e_VN-1976-688.jpg_2200x2200q80.jpg",
        "https://img.lazcdn.com/us/domino/7ba1fcc0-8475-4d5f-a685-c7a1816352d2_VN-1976-688.jpg_2200x2200q80.jpg",
    ];

    const [mainBannerIndex, setMainBannerIndex] = useState(0);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (intervalRef.current) return;
        intervalRef.current = setInterval(() => {
            setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
        }, 4000);
        return () => {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        };
    }, []);

    const handlePrev = () => {
        setMainBannerIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
    };

    const handleMouseEnter = () => {
        clearInterval(intervalRef.current);
    };

    const handleMouseLeave = () => {
        intervalRef.current = setInterval(() => {
            setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
        }, 4000);
    };

    // Heights for top banner panel (mobile/tablet/desktop)
    const panelHeights = {
        base: "h-[172px]",
        md: "md:h-[258px]",
        lg: "lg:h-[344px]",
    };

    // Heights for bottom panel (half top on mobile/tablet, equal on desktop)
    const bottomPanelHeights = {
        base: "h-[86px]",
        md: "md:h-[129px]",
        lg: "lg:h-[344px]",
    };

    return (
        <div className="mx-auto w-full max-w-[1600px] px-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px] gap-0 items-stretch mb-0">
            {/* Top banner panel */}
            <div className={`relative w-full ${panelHeights.base} ${panelHeights.md} ${panelHeights.lg}`}>
                <button
                    onClick={handlePrev}
                    className="absolute left-0 sm:left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronLeft className="text-sm sm:text-base" />
                </button>
                <div
                    className="overflow-hidden w-full h-full"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div
                        className="flex transition-transform duration-300 ease-in-out mt-1"
                        style={{ transform: `translateX(-${mainBannerIndex * 100}%)` }}
                    >
                        {banners.map((banner, index) => (
                            <div key={index} className={`flex-shrink-0 w-full h-full ${panelHeights.base} ${panelHeights.md} ${panelHeights.lg}`}>
                                <img
                                    src={banner}
                                    alt={`Main Banner ${index + 1}`}
                                    className="w-full h-full object-cover rounded-md"
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <button
                    onClick={handleNext}
                    className="absolute right-0 sm:right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronRight className="text-sm sm:text-base" />
                </button>
            </div>

            {/* Bottom right panel (orange) */}
            <div className={`relative w-full flex items-center m-1 ${bottomPanelHeights.base} ${bottomPanelHeights.md} ${bottomPanelHeights.lg}`}>
                <img
                    src="https://cdnphoto.dantri.com.vn/BasMhu_5Mk7aVMH1wJc_iWd6Eac=/thumb_w/1020/2024/01/13/shop5-1705118054335.jpg"
                    alt="Static Voucher"
                    className="w-full h-full object-cover rounded-md shadow-lg lg:rounded-l-none"
                />
            </div>
        </div>
    );
};

export default PanelSection;
