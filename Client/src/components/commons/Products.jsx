import {useEffect, useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import ProductCard from "./ProductCard.jsx";
import { selectProductsStatus, selectAllProducts, selectSearchResults, selectSearchStatus } from "../features/products/productSlice.js";
import { fetchLandingProducts } from "../features/products/productThunk.js";
import {selectFilteredProducts} from "../features/products/productSelector.js";

const Products = () => {
    const dispatch = useDispatch();
    const location = useLocation();
    const filteredProducts = useSelector(selectFilteredProducts);
    const allProducts = useSelector(selectAllProducts);
    const searchResults = useSelector(selectSearchResults);
    const status = useSelector(selectProductsStatus);
    const searchStatus = useSelector(selectSearchStatus);
    
    // Determine if we're on search page or landing page
    const isSearchPage = location.pathname.includes('/search');
    
    // Use search results if on search page, otherwise use regular products
    // On landing page show all fetched products without applying filters by default
    const displayProducts = isSearchPage ? searchResults.items : allProducts;
    const displayStatus = isSearchPage ? searchStatus : status;

    useEffect(() => {
        if (status === 'idle' && !isSearchPage) {
            dispatch(fetchLandingProducts(20));
        }
    }, [dispatch, status, isSearchPage]);

    if (displayStatus === 'loading') {
        return (
            <div className="container mx-auto py-8">
                <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
                    <div className="animate-spin inline-block w-6 h-6 border-4 border-orange-300 border-t-orange-500 rounded-full mb-3"></div>
                    <div className="text-gray-600">Loading products...</div>
                </div>
            </div>
        );
    }

    if (displayStatus === 'failed') {
        return (
            <div className="container mx-auto py-8">
                <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
                    <div className="text-red-600 font-semibold">Failed to load products.</div>
                    <div className="text-gray-500 text-sm">Please refresh the page or try again later.</div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-4">
                Products
            </h2>
            {displayProducts.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border p-10 text-center">
                    <div className="text-6xl mb-3">🧐</div>
                    <div className="text-gray-800 font-semibold mb-1">No products found</div>
                    <div className="text-gray-500 text-sm">Try adjusting filters or searching a different term.</div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 sm:gap-6">
                    {displayProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;
