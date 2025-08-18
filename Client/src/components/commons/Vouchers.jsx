import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Voucher = () => {
    const vouchers = [
        "https://via.placeholder.com/250x150/ff9999/000000?text=Voucher+1",
        "https://via.placeholder.com/250x150/99ccff/000000?text=Voucher+2",
        "https://via.placeholder.com/250x150/99ff99/000000?text=Voucher+3",
        "https://via.placeholder.com/250x150/ffcc99/000000?text=Voucher+4",
        "https://via.placeholder.com/250x150/ccccff/000000?text=Voucher+5",
        "https://via.placeholder.com/250x150/ffb3e6/000000?text=Voucher+6",
    ];

    const [startIndex, setStartIndex] = useState(0);

    const handlePrev = () => {
        setStartIndex((prev) => (prev === 0 ? vouchers.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setStartIndex((prev) => (prev + 1 >= vouchers.length ? 0 : prev + 1));
    };

    return (
        <div className=" flex flex-col justify-center px-1 sm:px-4 py-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
            {/* Title */}
            <h2 className="font-mono text-xs sm:text-base md:text-xl lg:text-2xl font-semibold text-red-600 mb-4 sm:mb-6 ">
                Voucher
            </h2>

            {/* Voucher slider */}
            <div className="relative w-full max-w-7xl mx-auto flex items-center">
                {/* Left button */}
                <button
                    onClick={handlePrev}
                    className="absolute left-0 sm:left-2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronLeft className="text-sm sm:text-base" />
                </button>

                {/* Voucher list */}
                <div className="overflow-hidden w-full">
                    <div
                        className="flex transition-transform duration-300 ease-in-out"
                        style={{ transform: `translateX(-${startIndex * (100 / 2)}%)` }}
                    >
                        {vouchers.map((voucher, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-1 sm:px-2"
                            >
                                <img
                                    src={voucher}
                                    alt={`Voucher ${index + 1}`}
                                    className="w-full h-[100px] sm:h-[120px] md:h-[140px] lg:h-[150px] object-cover rounded-xl shadow-lg"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right button */}
                <button
                    onClick={handleNext}
                    className="absolute right-0 sm:right-2 z-10 bg-white p-1 sm:p-2 rounded-full shadow hover:bg-gray-200"
                >
                    <FaChevronRight className="text-sm sm:text-base" />
                </button>
            </div>
        </div>
    );
};

export default Voucher;