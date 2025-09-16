
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import Products from "../components/commons/Products";
import Filter from "../components/commons/Filter";
import SearchInfor from "../components/commons/SearchInfor";
import Pagination from "../components/commons/Pagination";
import { searchProducts } from "../components/features/products/productThunk.js";
import { selectSearchResults, selectSearchStatus } from "../components/features/products/productSlice.js";

const SearchPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchResults = useSelector(selectSearchResults);
    const searchStatus = useSelector(selectSearchStatus);
    
    // Get search parameters from URL
    const searchQuery = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const color = searchParams.get('color') || '';
    const rating = searchParams.get('rating') || '';
    const sortBy = searchParams.get('sortBy') || 'featured';
    const page = parseInt(searchParams.get('page')) || 1;
    
    // Perform search when parameters change
    useEffect(() => {
        const searchParams = {
            searchQuery,
            category,
            color,
            rating,
            sortBy,
            page: page,
            limit: 20
        };
        
        // Always search if there are any parameters, including just category
        if (searchQuery || category || color || rating) {
            console.log('Dispatching search with params:', searchParams);
            dispatch(searchProducts(searchParams));
        } else {
            console.log('No search parameters, skipping search');
        }
    }, [dispatch, searchQuery, category, color, rating, sortBy, page]);

    // Handle pagination
    const handlePageChange = (newPage) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', newPage.toString());
        navigate(`/search?${params.toString()}`);
    };

    // Debug logging
    console.log('SearchPage - searchResults:', searchResults);
    console.log('SearchPage - page:', page);
    console.log('SearchPage - totalPages:', searchResults.totalPages);
    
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
                                <div className="mt-8">
                                    <Pagination 
                                        currentPage={page}
                                        totalPages={searchResults.totalPages || 1}
                                        onPageChange={handlePageChange}
                                        totalItems={searchResults.total || 0}
                                        itemsPerPage={searchResults.limit || 20}
                                    />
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
