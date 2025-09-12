
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Products from "../components/commons/Products";
import Filter from "../components/commons/Filter";
import SearchInfor from "../components/commons/SearchInfor";
import Pagination from "../components/commons/Pagination";
import { searchProducts } from "../components/features/products/productThunk.js";
import { selectSearchResults, selectSearchStatus } from "../components/features/products/productSlice.js";

const SearchPage = () => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const searchResults = useSelector(selectSearchResults);
    const searchStatus = useSelector(selectSearchStatus);
    
    // Get search parameters from URL
    const searchQuery = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const color = searchParams.get('color') || '';
    const rating = searchParams.get('rating') || '';
    const sortBy = searchParams.get('sortBy') || 'featured';
    const page = searchParams.get('page') || 1;
    
    // Perform search when parameters change
    useEffect(() => {
        const searchParams = {
            searchQuery,
            category,
            color,
            rating,
            sortBy,
            page: Number(page),
            limit: 20
        };
        
        // Only search if there are actual search parameters
        if (searchQuery || category || color || rating) {
            dispatch(searchProducts(searchParams));
        }
    }, [dispatch, searchQuery, category, color, rating, sortBy, page]);
    
    return (
        <div>
            <SearchInfor />
            <div className="relative flex">
                <Filter />
                <div className="flex-1 flex flex-col relative">
                    <div className="relative max-w-[990px] w-full ">
                        {searchStatus === 'loading' ? (
                            <div className="text-center py-10">Searching products...</div>
                        ) : searchStatus === 'failed' ? (
                            <div className="text-center py-10 text-red-500">Failed to search products.</div>
                        ) : (
                            <>
                                <Products />
                                <div className="absolute right-0 -bottom-10">
                                    <Pagination />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchPage;
