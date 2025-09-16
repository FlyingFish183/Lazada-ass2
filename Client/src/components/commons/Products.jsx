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
    const products = useSelector(selectFilteredProducts);
    const searchResults = useSelector(selectSearchResults);
    const status = useSelector(selectProductsStatus);
    const searchStatus = useSelector(selectSearchStatus);
    
    // Determine if we're on search page or landing page
    const isSearchPage = location.pathname.includes('/search');
    
    // Use search results if on search page, otherwise use regular products
    const displayProducts = isSearchPage ? searchResults.items : products;
    const displayStatus = isSearchPage ? searchStatus : status;

    useEffect(() => {
        if (status === 'idle' && !isSearchPage) {
            dispatch(fetchLandingProducts(20));
        }
    }, [dispatch, status, isSearchPage]);

    if (displayStatus === 'loading') {
        return <div className="text-center py-10">Loading products...</div>;
    }

    if (displayStatus === 'failed') {
        return <div className="text-center py-10 text-red-500">Failed to load products.</div>;
    }

    return (
        <div className="container mx-auto py-0">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">
                Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2">
                {displayProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                {displayProducts.length === 0 && "NO FOUND PRODUCT"}
            </div>
        </div>
    );
};

export default Products;
