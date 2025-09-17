// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { Outlet } from "react-router-dom";
import SellerTopBar from "../commons/seller/SellerTopBar.jsx";

const SellerLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Top Bar */}
            <SellerTopBar />

            {/* Centered Outlet */}
            <main className="flex flex-1 items-center justify-center p-4">
                <Outlet />
            </main>
        </div>
    );
};

export default SellerLayout;
