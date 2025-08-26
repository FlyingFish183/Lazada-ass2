import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";
import GuessLayout from "../components/layouts/GuessLayout.jsx";
import SellerLayout from "../components/layouts/SellerLayout.jsx";
import SellerLog from "../components/commons/seller/SellerLog.jsx";

import SellerSignUp from "../components/commons/seller/SellerSignUp.jsx";
import ShipperLayout from "../components/layouts/ShipperLayout.jsx";
import ProfileLayout from "../components/layouts/ProfileLayout.jsx";
import ShipperLogPage from "../pages/ShipperLogPage.jsx";
import UserProfilePage from "../pages/UserProfilePage.jsx";
import ShipperSignUp from "../components/commons/shipper/ShipperSignUp.jsx";
import ProductDetailPage from "../pages/ProductDetailPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import ShoppingCardPage from "../pages/ShoppingCardPage.jsx";
import CheckOutPage from "../pages/CheckOutPage.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import OrderHistoryPage from "../pages/OrderHistoryPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <GuessLayout />,
        children: [
            { index: true, element: <LandingPage /> },
            { path: "search", element: <SearchPage /> }, // ✅ public route for guests
            { path: "customer/productdetail", element: <ProductDetailPage /> }, // also public
           
        ],
    },
    {
        path: "/customer",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <SearchPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "productdetail",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <ProductDetailPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "shoppingcart",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <ShoppingCardPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "profile",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <UserProfilePage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "history",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <OrderHistoryPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "checkout",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <CheckOutPage />
                    </ProtectedRoute>
                ),
            },
        ],
    },
    {
        path: "/seller",
        element: <SellerLayout />,
        children: [
            { path: "log", element: <SellerLog /> },
            {
                path: "dashboard",
                element: (
                    <ProtectedRoute allowedRole="seller">
                        <div>Seller Dashboard</div>
                    </ProtectedRoute>
                ),
            },
        ],
    },
    {
        path: "/shipper",
        element: <ShipperLayout />,
        children: [
            { path: "log", element: <ShipperLogPage /> },
            {
                path: "dashboard",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <div>Shipper Dashboard</div>
                    </ProtectedRoute>
                ),
            },
        ],
    },


]);

export default router;
