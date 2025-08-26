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
        if (intervalRef.current) return; // 🚀 stop if already set

        intervalRef.current = setInterval(() => {
            setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
        }, 4000);

        return () => {
            clearInterval(intervalRef.current);
            intervalRef.current = null; // reset properly
        };
    }, []);

    // Manual navigation for main banner
    const handlePrev = () => {
        setMainBannerIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
    };

    // Pause auto-scroll on hover
    const handleMouseEnter = () => {
        clearInterval(intervalRef.current);
    };

    const handleMouseLeave = () => {
        intervalRef.current = setInterval(() => {
            setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
        }, 4000);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[988px_194px] gap-4 max-w-[1200px] mx-auto">
            {/* Left big banner with auto-scroll and manual navigation */}
            <div className="relative w-full lg:w-[988px] h-[172px] sm:h-[258px] lg:h-[344px]">
                {/* Left button */}
                <button
                    onClick={handlePrev}
                    className="absolute left-0 sm:left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronLeft className="text-sm sm:text-base" />
                </button>

                {/* Banner display */}
                <div
                    className="overflow-hidden w-full h-full"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div
                        className="flex transition-transform duration-300 ease-in-out"
                        style={{ transform: `translateX(-${mainBannerIndex * 100}%)` }}
                    >
                        {banners.map((banner, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-full h-full"
                            >
                                <img
                                    src={banner}
                                    alt={`Main Banner ${index + 1}`}
                                    className="w-full h-full object-cover rounded-md"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right button */}
                <button
                    onClick={handleNext}
                    className="absolute right-0 sm:right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronRight className="text-sm sm:text-base" />
                </button>
            </div>

            {/* Right side panel - static image */}
            <div className="relative w-full lg:w-[194px] h-[100px] sm:h-[100px] lg:h-[344px] ">
                <img
                    src="https://cdnphoto.dantri.com.vn/BasMhu_5Mk7aVMH1wJc_iWd6Eac=/thumb_w/1020/2024/01/13/shop5-1705118054335.jpg" // Static image, replace with your desired URL
                    alt="Static Voucher"
                    className="w-full h-full object-cover rounded-md shadow-lg"
                />
            </div>
        </div>
    );
};

export default PanelSection;