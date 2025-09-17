// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
    setCategoryFilter,
    setPriceRange,
    setColor,
    setRating,
    clearFilters,
} from "../features/products/productSlice.js";

const Filter = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const filters = useSelector((state) => state.products.filters);

    const [showAll, setShowAll] = useState(false);

    // Update URL when filters change
    const updateURL = (newFilters) => {
        const params = new URLSearchParams(searchParams);
        
        // Reset page to 1 when filters change
        params.set('page', '1');
        
        // Update filter parameters
        if (newFilters.category) {
            params.set('category', newFilters.category);
        } else {
            params.delete('category');
        }
        
        if (newFilters.color && newFilters.color.length > 0) {
            params.set('color', newFilters.color.join(','));
        } else {
            params.delete('color');
        }
        
        if (newFilters.rating) {
            params.set('rating', newFilters.rating.toString());
        } else {
            params.delete('rating');
        }
        
        // Update price range parameters
        if (newFilters.priceRange && (newFilters.priceRange[0] > 0 || newFilters.priceRange[1] < 10000)) {
            if (newFilters.priceRange[0] > 0) {
                params.set('minPrice', newFilters.priceRange[0].toString());
            } else {
                params.delete('minPrice');
            }
            if (newFilters.priceRange[1] < 10000) {
                params.set('maxPrice', newFilters.priceRange[1].toString());
            } else {
                params.delete('maxPrice');
            }
        } else {
            params.delete('minPrice');
            params.delete('maxPrice');
        }
        
        
        navigate(`/search?${params.toString()}`);
    };

    const categories = [
        "ELECTRONICS",
        "FASHION", 
        "HOME",
        "BEAUTY",
        "SPORTS",
        "AUTOMOTIVE",
        "GROCERY",
        "BOOKS",
        "WATCHES",
        "CAMERAS",
        "COMPUTERS",
        "MOBILE",
        "OTHER"
    ];

    const handleCategoryChange = (e) => {
        const newCategory = e.target.value;
        dispatch(setCategoryFilter(newCategory));
        updateURL({ ...filters, category: newCategory });
    };

    const handlePriceChange = (min, max) => {
        const minPrice = min === '' ? 0 : Number(min);
        const maxPrice = max === '' ? 10000 : Number(max);
        const newPriceRange = [minPrice, maxPrice];
        dispatch(setPriceRange(newPriceRange));
        // Note: Price range is not typically sent to backend in URL params
    };

    const handleApplyPriceFilter = () => {
        updateURL({ ...filters, priceRange: filters.priceRange });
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
        updateURL({ ...filters, color: newColors });
    };

    const handleRatingChange = (e) => {
        const newRating = Number(e.target.value);
        dispatch(setRating(newRating));
        updateURL({ ...filters, rating: newRating });
    };



    const visibleCategories = showAll ? categories : categories.slice(0, 5);

    return (
        <div className="w-full lg:max-w-[240px] bg-white rounded-xl shadow-md p-4 mb-4 lg:mb-0">
            {/* Header with Clear All */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-center">Filters</h3>
                <button
                    onClick={() => {
                        dispatch(clearFilters());
                        navigate('/search');
                    }}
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
                <div className="flex items-center gap-2 mb-2">
                    <input
                        type="number"
                        placeholder="Min"
                        min="0"
                        className="w-20 border rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={filters.priceRange[0] === 0 ? '' : filters.priceRange[0]}
                        onChange={(e) =>
                            handlePriceChange(e.target.value, filters.priceRange[1])
                        }
                    />
                    <span className="text-gray-500">-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        min="0"
                        className="w-20 border rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={filters.priceRange[1] === 10000 ? '' : filters.priceRange[1]}
                        onChange={(e) =>
                            handlePriceChange(filters.priceRange[0], e.target.value)
                        }
                    />
                </div>
                <button
                    onClick={handleApplyPriceFilter}
                    className="w-full bg-blue-500 text-white py-2 px-3 rounded-md text-sm hover:bg-blue-600 transition-colors"
                >
                    Apply Price Filter
                </button>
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
                <div className="border-b-1 mt-5 border-gray-300"></div>
            </div>

        </div>
    );
};

export default Filter;
