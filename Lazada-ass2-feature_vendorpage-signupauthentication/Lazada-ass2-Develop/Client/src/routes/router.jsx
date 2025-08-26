import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";
import GuessLayout from "../components/layouts/GuessLayout.jsx";
import SellerLayout from "../components/layouts/SellerLayout.jsx";
import SellerLog from "../components/commons/seller/SellerLog.jsx";
import ShipperLayout from "../components/layouts/ShipperLayout.jsx";
import ShipperLogPage from "../pages/ShipperLogPage.jsx";
import CustomerDashboard from "../pages/CustomerDashboard.jsx";
import VendorDashboard from "../pages/VendorDashboard.jsx";
import ProtectedRoute from "../components/commons/auth/ProtectedRoute.jsx";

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
            { path: "/customer" , element: <SearchPage />}
        ]
    },
    {
        path: "/customer/dashboard",
        element: (
            <ProtectedRoute allowedRoles={['customer']} redirectTo="/">
                <CustomerDashboard />
            </ProtectedRoute>
        )
    },
    {
        path: "/seller",
        element: (
            <ProtectedRoute allowedRoles={['vendor']} redirectTo="/">
                <SellerLayout />
            </ProtectedRoute>
        ),
        children : [
            { path: "/seller/log", element: <SellerLog /> },
        ]
    },
    {
        path: "/vendor/dashboard",
        element: (
            <ProtectedRoute allowedRoles={['vendor']} redirectTo="/">
                <VendorDashboard />
            </ProtectedRoute>
        )
    },
    {
        path: "/shipper",
        element: (
            <ProtectedRoute allowedRoles={['shipper']} redirectTo="/">
                <ShipperLayout />
            </ProtectedRoute>
        ),
        children : [
            { path: "/shipper/log", element: <ShipperLogPage /> },
        ]
    },
])
export default router