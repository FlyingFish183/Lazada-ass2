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
        return <div className="p-4 text-center">Loading product details...</div>;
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
