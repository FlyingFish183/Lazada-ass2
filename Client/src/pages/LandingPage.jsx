// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useEffect } from "react";
import MainLayout from "../components/layouts/MainLayout.jsx";
import BannerSection from "../components/commons/BannerSection.jsx";
import Voucher from "../components/commons/Vouchers.jsx";
import Categories from "../components/commons/Categories.jsx";
import Products from "../components/commons/Products.jsx";

const LandingPage = () => {
    // Handle viewport scaling for different screen sizes
    useEffect(() => {
        // Create or update viewport meta tag
        let viewport = document.querySelector('meta[name="viewport"]');
        
        if (!viewport) {
            viewport = document.createElement('meta');
            viewport.name = 'viewport';
            document.head.appendChild(viewport);
        }
        
        const handleResize = () => {
            if (window.innerWidth <= 1280 && window.innerWidth > 1024) {
                // For smaller desktop screens
                viewport.content = 'width=device-width, initial-scale=0.9, maximum-scale=1.0, user-scalable=1';
            } else {
                // For mobile and larger screens
                viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=1';
            }
        };

        // Set initial viewport
        handleResize();
        
        // Add resize event listener
        window.addEventListener('resize', handleResize);
        
        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            // Reset viewport on unmount if needed
            if (viewport) {
                viewport.content = 'width=device-width, initial-scale=1.0';
            }
        };
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 w-full">
            <div className="w-full mx-auto px-0">
                <BannerSection className="mb-0" />
                <Voucher className="mt-0" />
                <Categories />
                <Products />
            </div>
        </div>
    );
};

export default LandingPage;