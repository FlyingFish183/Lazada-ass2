import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";
import GuessLayout from "../components/layouts/GuessLayout.jsx";
import SellerLayout from "../components/layouts/SellerLayout.jsx";
import SellerLog from "../components/commons/seller/SellerLog.jsx";
import ShipperLayout from "../components/layouts/ShipperLayout.jsx";
import ShipperLogPage from "../pages/ShipperLogPage.jsx";
import ProductDetailPage from "../pages/ProductDetailPage.jsx";


const router = createBrowserRouter([
    {
        path: "/",
        element: <GuessLayout />,
        children : [
            { path: "/", element: <LandingPage /> },
        ]
    },
    {
        path : "/customer",
        element: <GuessLayout/>,
        children: [
            { path: "/customer" , element: <SearchPage />},
            { path: "/customer/productdetail" , element: <ProductDetailPage /> }
        ]

    },
    {
        path: "/seller",
        element: <SellerLayout />,
        children : [
            { path: "/seller/log", element: <SellerLog /> },
        ]
    },
    {
        path: "/shipper",
        element: <ShipperLayout />,
        children : [
            { path: "/shipper/log", element: <ShipperLogPage /> },
        ]
    },
])
export default router