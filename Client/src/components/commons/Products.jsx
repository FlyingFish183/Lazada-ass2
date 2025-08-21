import {useEffect, useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import ProductCard from "./ProductCard.jsx";
import { selectProductsStatus} from "../features/products/productSlice.js";
import fetchProductsDummy from "../features/products/productThunk.js";
import {selectFilteredProducts} from "../features/products/productSelector.js";

const Products = () => {
    const dispatch = useDispatch();
    const products = useSelector(selectFilteredProducts);
    const status = useSelector(selectProductsStatus);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProductsDummy());
        }
    }, [dispatch, status]);

    if (status === 'loading') {
        return <div className="text-center py-10">Loading products...</div>;
    }

    if (status === 'failed') {
        return <div className="text-center py-10 text-red-500">Failed to load products.</div>;
    }

    return (
        <div className="container mx-auto py-1">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-1">
                Products
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                {products.length === 0 && "NO FOUND PRODUCT"}
            </div>

            {/* Load More Button */}
            <div className="flex justify-center mt-8">
                <button className="px-50 py-2 text-gray-700 font-semibold rounded-md shadow-md border border-transparent hover:scale-102 hover:bg-gray-200 hover:shadow-lg transition-all duration-200">
                    Load More...
                </button>
            </div>
            <div className="border-b-1 border-gray-300 mt-5"></div>
        </div>
    );
};

export default Products;
