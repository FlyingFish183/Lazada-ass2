// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";
import GuessLayout from "../components/layouts/GuessLayout.jsx";
import SellerLayout from "../components/layouts/SellerLayout.jsx";
import SellerLog from "../components/commons/seller/SellerLog.jsx";
import SellerDashboardWithRedux from "../components/commons/seller/vendor/SellerDashboard.jsx";
import ProductList from "../components/commons/seller/vendor/ProductList.jsx";
import SellerStatistics from "../components/commons/seller/vendor/SellerStatistics.jsx";
import SellerOrders from "../components/commons/seller/vendor/SellerOrders.jsx";

import ShipperDashboardLayout from "../components/layouts/ShipperDashboardLayout.jsx";
import ShipperLogLayout from "../components/layouts/ShipperLogLayout.jsx";

import UserProfilePage from "../pages/UserProfilePage.jsx";
import ProductDetailPage from "../pages/ProductDetailPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import ShoppingCardPage from "../pages/ShoppingCardPage.jsx";
import CheckOutPage from "../pages/CheckOutPage.jsx";
import OrderHistoryPage from "../pages/OrderHistoryPage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import PrivacyPage from "../pages/PrivacyPage.jsx";
import HelpPage from "../pages/HelpPage.jsx";
import ShipperDashboard from "../components/commons/shipper/ShipperDashboard.jsx";
import ShipperActiveOrders from "../components/commons/shipper/ShipperActiveOrders.jsx";
import ShipperAvailableOrders from "../components/commons/shipper/ShipperAvailableOrders.jsx";
import ShipperOrderHistory from "../components/commons/shipper/ShipperOrderHistory.jsx";
import ShipperProfile from "../components/commons/profile/ShipperProfile.jsx";
import ShipperLog from "../components/commons/shipper/ShipperLog.jsx";
import CustomerProfile from "../components/commons/profile/CustomerProfile.jsx";
import VendorProfile from "../components/commons/profile/VendorProfile.jsx";
import UpdatePassword from "../components/commons/profile/UpdatePassword.jsx";
import OrderSuccessPage from "../pages/OrderSuccessPage.jsx";
import ShopDetailPage from "../pages/ShopDetailPage.jsx";
import PolicyPage from "../pages/PolicyPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <GuessLayout />,
        children: [
            { index: true, element: <LandingPage /> },
            { path: "search", element: <SearchPage /> }, // public route for guests
            { path: "customer/productdetail", element: <ProductDetailPage /> }, // also public
            { path: "shop/:shopId", element: <ShopDetailPage /> }, // public shop detail page
            { path: "about", element: <AboutPage /> }, // about page
            { path: "help", element: <HelpPage /> }, // help page
            { path: "policy", element: <PolicyPage /> }, // policy page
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
                        <CustomerProfile />
                    </ProtectedRoute>
                ),
            },
            {
                path: "profile/update-password",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <UpdatePassword />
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
            {
                path: "order-success",
                element: (
                    <ProtectedRoute allowedRole="customer">
                        <OrderSuccessPage />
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
                path: "profile/update-password",
                element: (
                    <ProtectedRoute allowedRole="seller">
                        <UpdatePassword userType="seller" />
                    </ProtectedRoute>
                ),
            },
            {
                path: "",
                element: (
                    <ProtectedRoute allowedRole="seller">
                        <SellerDashboardWithRedux />
                    </ProtectedRoute>
                ),
                children: [
                    {
                        path: "products",
                        element: (
                            <ProtectedRoute allowedRole="seller">
                                <ProductList />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "profile",
                        element: (
                            <ProtectedRoute allowedRole="seller">
                               <VendorProfile />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "statistics",
                        element: (
                            <ProtectedRoute allowedRole="seller">
                                <SellerStatistics />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "orders",
                        element: (
                            <ProtectedRoute allowedRole="seller">
                                <SellerOrders />
                            </ProtectedRoute>
                        ),
                    },
                ],
            },
            {
                path: "*",
                element: (
                    <ProtectedRoute allowedRole="seller">
                        <SellerDashboardWithRedux />
                    </ProtectedRoute>
                ),
            },
        ],
    },
    {
        path: "/shipper",
        element: <ShipperLogLayout />,
        children : [
            {
                path :"log",
                element : <ShipperLog />
            }
        ]
           
    },
    {
        path: "/shipper",
        element: <ShipperDashboardLayout />,
        children: [
            {
                path: "dashboard",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <ShipperDashboard />
                    </ProtectedRoute>
                ),
            },
            {
                path: "active-orders",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <ShipperActiveOrders />
                    </ProtectedRoute>
                ),
            },
            {
                path: "available-orders",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <ShipperAvailableOrders />
                    </ProtectedRoute>
                ),
            },
            {
                path: "history",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <ShipperOrderHistory />
                    </ProtectedRoute>
                ),
            },
            {
                path: "account",
                element: (
                    <ProtectedRoute allowedRole="shipper">
                        <ShipperProfile />
                    </ProtectedRoute>
                ),
            },
        ],
    },
   

]);

export default router;
