// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Voucher = () => {
    const vouchers = [
        "https://klfoodie.com/wp-content/uploads/2021/06/IMG_7434.jpg",
        "https://klfoodie.com/wp-content/uploads/2021/06/IMG_7434.jpg",
        "https://klfoodie.com/wp-content/uploads/2021/06/IMG_7434.jpg",
        "https://klfoodie.com/wp-content/uploads/2021/06/IMG_7434.jpg",
        "https://klfoodie.com/wp-content/uploads/2021/06/IMG_7434.jpg",


    ];

    const [startIndex, setStartIndex] = useState(0);

    const handlePrev = () => {
        setStartIndex((prev) => (prev === 0 ? vouchers.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setStartIndex((prev) => (prev + 1 >= vouchers.length ? 0 : prev + 1));
    };

    // Calculate how many vouchers to show based on screen size
    const getVouchersPerView = () => {
        if (typeof window === 'undefined') return 1;
        if (window.innerWidth < 640) return 2; // Mobile: show 2 vouchers
        if (window.innerWidth < 768) return 2; // Small tablets: show 2 vouchers
        if (window.innerWidth < 1024) return 3; // Tablets: show 3 vouchers
        return 4; // Desktop: show 4 vouchers
    };

    const vouchersPerView = getVouchersPerView();
    const voucherWidth = 100 / vouchersPerView;

    return (
        <div className="flex flex-col mx-auto py-2 sm:py-3 max-w-[1920px] w-full px-2 sm:px-4">
            {/* Title */}
            <h2 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-600 mb-2 px-1">
                Vouchers
            </h2>

            {/* Voucher slider */}
            <div className="relative w-full flex items-center">
                {/* Left button - hidden on mobile */}
                <button
                    onClick={handlePrev}
                    className="hidden sm:block absolute left-0 sm:left-1 z-10 bg-white p-1.5 sm:p-2 rounded-full shadow hover:bg-gray-100 active:bg-gray-200 transition-colors"
                    aria-label="Previous voucher"
                >
                    <FaChevronLeft className="text-sm sm:text-base" />
                </button>

                {/* Voucher list */}
                <div className="w-full overflow-hidden">
                    <div
                        className="flex transition-transform duration-300 ease-in-out"
                        style={{ transform: `translateX(-${startIndex * voucherWidth}%)` }}
                    >
                        {vouchers.map((voucher, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0"
                                style={{ width: `${voucherWidth}%` }}
                            >
                                <div className="px-1 h-full">
                                    <img
                                        src={voucher}
                                        alt={`Voucher ${index + 1}`}
                                        className="w-full h-[80px] xs:h-[90px] sm:h-[100px] md:h-[120px] lg:h-[140px] object-cover rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right button - hidden on mobile */}
                <button
                    onClick={handleNext}
                    className="hidden sm:block absolute right-0 sm:right-1 z-10 bg-white p-1.5 sm:p-2 rounded-full shadow hover:bg-gray-100 active:bg-gray-200 transition-colors"
                    aria-label="Next voucher"
                >
                    <FaChevronRight className="text-sm sm:text-base" />
                </button>
            </div>
        </div>
    );
};

export default Voucher;