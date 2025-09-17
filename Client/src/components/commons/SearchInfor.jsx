// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import {useDispatch, useSelector} from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import {selectFilters, setSortBy} from "../features/products/productSlice.js";

const SearchInfor = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const search = useSelector(selectFilters);
    const searchResult = search.searchQuery === '' ? search.category : search.searchQuery
    const currentSortBy = searchParams.get('sortBy') || 'featured';
    
    const handleSortBy = (e) => {
        const newSortBy = e.target.value;
        dispatch(setSortBy(newSortBy));
        
        // Update URL with new sort parameter
        const params = new URLSearchParams(searchParams);
        if (newSortBy && newSortBy !== 'featured') {
            params.set('sortBy', newSortBy);
        } else {
            params.delete('sortBy');
        }
        navigate(`/search?${params.toString()}`);
    };

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-3 mb-4 mt-5">
            {/* Left: Title + subtitle */}
            <div>
                <h2 className="text-lg font-semibold">
                    {searchResult}
                </h2>
                <p className="text-sm text-gray-500">
                    Showing results for {searchResult}
                </p>
            </div>

            {/* Right: Sort + View */}
            <div className="flex items-center gap-4 mt-3 md:mt-0">
                {/* Sort */}
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">Sort By:</span>
                    <select
                        value={currentSortBy}
                        onChange={handleSortBy}
                        className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring focus:ring-blue-200"
                    >
                        <option value="featured">Best Match</option>
                        <option value="price-low">Lowest Price</option>
                        <option value="price-high">Highest Price</option>
                        <option value="newest">Newest</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default SearchInfor;
