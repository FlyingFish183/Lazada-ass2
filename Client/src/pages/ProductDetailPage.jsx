// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import {useDispatch, useSelector} from "react-redux";
import {useSearchParams} from "react-router-dom";
import {useEffect} from "react";

import ProductInfo from "../components/commons/productDetail/ProductInfo.jsx";
import ShopInfo from "../components/commons/productDetail/ShopInfo.jsx";

import {selectCurrentProduct, selectProductDetailStatus} from "../components/features/products/productSlice.js";
import {fetchProductById} from "../components/features/products/productThunk.js";
import {selectShopInfo, selectShopStatus} from "../components/features/shop/shopInforSlice.js";
import getShopStatistic from "../components/features/shop/shopThunk.js";
import ProductSpecifications from "../components/commons/productDetail/ProductSpecifications.jsx";

const ProductDetailPage = () => {
    const dispatch = useDispatch();
    const [params] = useSearchParams();

    const productId = params.get("productId");
    const shopId = params.get("shopId");
    
    // Fetch product details when productId changes
    useEffect(() => {
        if (productId) {
            dispatch(fetchProductById(productId));
        }
    }, [productId, dispatch]);
    
    // Fetch shop info when shopId changes
    useEffect(() => {
        if (shopId) {
            dispatch(getShopStatistic(shopId));
        }
    }, [shopId, dispatch]);
    
    // Get product details and status
    const product = useSelector(selectCurrentProduct);
    const productDetailStatus = useSelector(selectProductDetailStatus);
    
    // Get shop info & status
    const shop = useSelector(selectShopInfo);
    const shopStatus = useSelector(selectShopStatus);



    if (productDetailStatus === 'loading') {
        return (
            <div className="min-h-screen bg-gray-50 p-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Image skeleton */}
                    <div className="bg-white rounded-lg shadow-sm border p-4 lg:col-span-2">
                        <div className="w-full h-72 sm:h-96 bg-gray-200 rounded-md animate-pulse" />
                        <div className="mt-4 grid grid-cols-4 gap-2">
                            <div className="h-16 bg-gray-200 rounded animate-pulse" />
                            <div className="h-16 bg-gray-200 rounded animate-pulse" />
                            <div className="h-16 bg-gray-200 rounded animate-pulse" />
                            <div className="h-16 bg-gray-200 rounded animate-pulse" />
                        </div>
                    </div>

                    {/* Info skeleton */}
                    <div className="bg-white rounded-lg shadow-sm border p-4 space-y-3">
                        <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                        <div className="h-8 bg-gray-200 rounded w-24 mt-4 animate-pulse" />
                        <div className="h-10 bg-gray-200 rounded w-full mt-6 animate-pulse" />
                        <div className="h-10 bg-gray-200 rounded w-full animate-pulse" />
                    </div>

                    {/* Specifications skeleton (full width below) */}
                    <div className="bg-white rounded-lg shadow-sm border p-4 lg:col-span-3">
                        <div className="h-5 bg-gray-200 rounded w-44 mb-4 animate-pulse" />
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                            <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
                            <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    
    if (productDetailStatus === 'failed' || !product) {
        return <div className="p-4 text-center text-red-500">Product not found or failed to load.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col gap-6">
                    <ProductInfo product={product} />
                    <ShopInfo shop={shop} status={shopStatus} />
                    <ProductSpecifications product={product} />
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
