import {useDispatch, useSelector} from "react-redux";
import {selectFilters, setSortBy} from "../features/products/productSlice.js";

const SearchInfor = () => {
    const dispatch = useDispatch();
    const search = useSelector(selectFilters);
    const searchResult = search.searchQuery === '' ? search.category : search.searchQuery
    const handleSortBy = (e) => {
        dispatch(setSortBy(e.target.value));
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
