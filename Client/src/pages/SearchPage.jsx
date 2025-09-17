// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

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
    const minPriceParam = searchParams.get('minPrice');
    const maxPriceParam = searchParams.get('maxPrice');
    const minPrice = minPriceParam && minPriceParam !== 'null' ? minPriceParam : undefined;
    const maxPrice = maxPriceParam && maxPriceParam !== 'null' ? maxPriceParam : undefined;
    const sortBy = searchParams.get('sortBy') || 'featured';
    const page = parseInt(searchParams.get('page')) || 1;
    
    // Perform search when parameters change
    useEffect(() => {
        const searchParams = {
            searchQuery,
            category,
            color,
            rating,
            minPrice,
            maxPrice,
            sortBy,
            page: page,
            limit: 20
        };
        
        // Always search if there are any parameters, including just category
        if (searchQuery || category || color || rating || minPrice || maxPrice || sortBy !== 'featured') {
            console.log('Dispatching search with params:', searchParams);
            dispatch(searchProducts(searchParams));
        } else {
            console.log('No search parameters, skipping search');
        }
    }, [dispatch, searchQuery, category, color, rating, minPrice, maxPrice, sortBy, page]);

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
        <div className="min-h-screen bg-gray-50">
            <SearchInfor />
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Filter Sidebar */}
                    <div className="lg:w-64 flex-shrink-0">
                        <Filter />
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        {searchStatus === 'loading' ? (
                            <div className="text-center py-10">
                                <div className="animate-spin inline-block w-8 h-8 border-4 border-orange-300 border-t-orange-500 rounded-full mb-4"></div>
                                <div className="text-gray-600">Searching products...</div>
                            </div>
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
