// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ShipperNavigationBar from "../commons/shipper/ShipperNavigationBar.jsx";
import { fetchShipperInfo } from "../features/shipper/shipperThunk.js";
import ShipperTopBar from "../commons/shipper/ShipperTopBar.jsx";
import Footer from "../commons/Footer.jsx";

const ShipperDashboardLayout = () => {
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);

    useEffect(() => {
        // Fetch shipper info when dashboard loads
        if (token) {
            dispatch(fetchShipperInfo());
        }
    }, [dispatch, token]);

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Navigation Bar */}
            <ShipperNavigationBar />
            
            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default ShipperDashboardLayout;
