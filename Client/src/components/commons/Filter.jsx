import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
    setCategoryFilter,
    setPriceRange,
    setColor,
    setRating,
    setShipping,
    clearFilters,
} from "../features/products/productSlice.js";

const Filter = () => {
    const dispatch = useDispatch();
    const filters = useSelector((state) => state.products.filters);

    const [showAll, setShowAll] = useState(false);

    const categories = [
        "Men Clothes",
        "Mobile & Gadgets",
        "Consumer Electronics",
        "Computer & Accessories",
        "Cameras",
        "Watches",
        "Men Shoes",
        "Home Appliances",
        "Sport & Outdoor",
        "Automotive",
        "Women Clothes",
        "Moms, Kids & Babies",
        "Home & Living",
        "Beauty",
        "Health",
        "Women Shoes",
        "Women Bags & Accessories",
        "Fashion",
        "Grocery",
        "Books & Stationery"
    ];

    const handleCategoryChange = (e) => {
        dispatch(setCategoryFilter(e.target.value));
    };

    const handlePriceChange = (min, max) => {
        dispatch(setPriceRange([Number(min), Number(max)]));
    };

    const handleColorChange = (e) => {
        const value = e.target.value;
        const checked = e.target.checked;

        let newColors = [...filters.color];
        if (checked) {
            newColors.push(value);
        } else {
            newColors = newColors.filter((c) => c !== value);
        }
        dispatch(setColor(newColors));
    };

    const handleRatingChange = (e) => {
        dispatch(setRating(Number(e.target.value)));
    };

    const handleShippingChange = (e) => {
        dispatch(setShipping(e.target.value));
    };

    const visibleCategories = showAll ? categories : categories.slice(0, 5);

    return (
        <div className="w-full max-w-[190px] rounded-xl shadow-md p-1">
            {/* Header with Clear All */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-center">Filters</h3>
                <button
                    onClick={() => dispatch(clearFilters())}
                    className="text-sm text-red-600 hover:underline"
                >
                    Clear All
                </button>
            </div>

            {/* Category */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Category</h4>
                <div className="flex flex-col gap-2 text-sm">
                    {visibleCategories.map((cat) => (
                        <label key={cat} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="category"
                                value={cat}
                                checked={filters.category === cat}
                                onChange={handleCategoryChange}
                                className="accent-blue-600"
                            />
                            {cat}
                        </label>
                    ))}
                </div>
                {/* Show More / Less toggle */}
                {categories.length > 5 && (
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="mt-2 text-xs text-blue-600 hover:underline"
                    >
                        {showAll ? "Show Less" : "Show More"}
                    </button>
                )}
                <div className="border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Price */}
            <div className="mb-4 mt-5 border-gray-800">
                <h4 className="text-sm font-semibold mb-2">Price</h4>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        className="w-18 border rounded-md p-1 text-sm"
                        onBlur={(e) =>
                            handlePriceChange(e.target.value, filters.priceRange[1])
                        }
                    />
                    <span>-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        className="w-18 border rounded-md p-1 text-sm"
                        onBlur={(e) =>
                            handlePriceChange(filters.priceRange[0], e.target.value)
                        }
                    />
                </div>
                <div className="border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Color */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Color</h4>
                <div className="flex flex-col gap-2 text-sm">
                    {["Red", "Blue", "Green", "Black"].map((col) => (
                        <label key={col} className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                value={col}
                                checked={filters.color.includes(col)}
                                onChange={handleColorChange}
                                className="accent-blue-600"
                            />{" "}
                            {col}
                        </label>
                    ))}
                </div>
                <div className="border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Shipping From */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Shipping From</h4>
                <select
                    className="w-full border rounded-md p-2 text-sm"
                    value={filters.shipping}
                    onChange={handleShippingChange}
                >
                    <option value="">All</option>
                    <option value="Ho Chi Minh">Ho Chi Minh</option>
                    <option value="Ha Noi">Ha Noi</option>
                    <option value="Da Nang">Da Nang</option>
                    <option value="Hai Phong">Hai Phong</option>
                    <option value="Hue">Hue</option>
                </select>
                <div className="border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Rating */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Rating</h4>
                <div className="flex flex-col gap-2 text-sm">
                    {[4, 3, 2, 1].map((r) => (
                        <label key={r} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="rating"
                                value={r}
                                checked={filters.rating === r}
                                onChange={handleRatingChange}
                                className="accent-blue-600"
                            />
                            {"★".repeat(r) + "☆".repeat(5 - r)} & up
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Filter;
