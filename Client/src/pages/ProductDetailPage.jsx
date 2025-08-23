import {useDispatch, useSelector} from "react-redux";
import {useSearchParams} from "react-router-dom";
import {useEffect} from "react";

import ProductInfo from "../components/commons/product_detail/ProductInfo.jsx";
import ShopInfo from "../components/commons/product_detail/ShopInfo.jsx";

import {selectProductById} from "../components/features/products/productSlice.js";
import {selectShopInfo, selectShopStatus} from "../components/features/shop/shopInforSlice.js";
import getShopStatistic from "../components/features/shop/shopThunk.js";
import ProductSpecifications from "../components/commons/product_detail/ProductSpecifications.jsx";

const ProductDetailPage = () => {
    const dispatch = useDispatch();
    const [params] = useSearchParams();

    const productId = Number(params.get("productId"));
    const shopId = Number(params.get("shopId"));

    // get product by ID
    const product = useSelector((state) => selectProductById(state, productId));
    // fetch shop info when shopId changes
    useEffect(() => {
        if (shopId) {
            dispatch(getShopStatistic(shopId));
        }
    }, [shopId, dispatch]);

    // get shop info & status
    const shop = useSelector(selectShopInfo);
    const shopStatus = useSelector(selectShopStatus);



    if (!product) {
        return <div className="p-4"></div>;
    }

    return (
        <div className="p-4">
            <div className="flex flex-col gap-6">
                <ProductInfo product={product} />
            </div>
            <ShopInfo shop={shop} status={shopStatus} />
            <ProductSpecifications product ={product}/>
        </div>
    );
};

export default ProductDetailPage;
