import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const PanelSection = () => {
    const banners = [
        "https://via.placeholder.com/988x344/ff9999/000000?text=Banner+1",
        "https://via.placeholder.com/988x344/99ccff/000000?text=Banner+2",
        "https://via.placeholder.com/988x344/99ff99/000000?text=Banner+3",
        "https://via.placeholder.com/988x344/ffcc99/000000?text=Banner+4",
        "https://via.placeholder.com/988x344/ccccff/000000?text=Banner+5",
        "https://via.placeholder.com/988x344/ffb3e6/000000?text=Banner+6",
    ];

    const [mainBannerIndex, setMainBannerIndex] = useState(0);
    const intervalRef = useRef(null);

    // Auto-scroll for main banner (left)
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setMainBannerIndex((prev) => (prev + 1 >= banners.length ? 0 : prev + 1));
        }, 4000); // 2000ms = 2 seconds

        // Cleanup interval on component unmount
        return () => clearInterval(intervalRef.current);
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
            <div className="relative w-full lg:w-[194px] h-[100px] sm:h-[100px] lg:h-[344px]">
                <img
                    src="https://via.placeholder.com/194x344/cccccc/000000?text=Static+Voucher" // Static image, replace with your desired URL
                    alt="Static Voucher"
                    className="w-full h-full object-cover rounded-md shadow-lg"
                />
            </div>
        </div>
    );
};

export default PanelSection;