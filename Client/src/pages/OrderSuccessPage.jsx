// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaShoppingBag } from 'react-icons/fa';

const OrderSuccessPage = () => {
    const navigate = useNavigate();

    const handleBackToHome = () => {
        navigate('/');
    };

    const handleViewOrders = () => {
        navigate('/customer/history');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
                {/* Success Icon */}
                <div className="mb-6">
                    <FaCheckCircle className="mx-auto text-6xl text-green-500" />
                </div>

                {/* Success Message */}
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    Order Placed Successfully!
                </h1>
                
                <p className="text-gray-600 mb-8">
                    Thank you for your purchase. Your order has been confirmed and will be processed shortly.
                </p>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <button
                        onClick={handleBackToHome}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2 font-medium"
                    >
                        <FaHome className="text-lg" />
                        Back to Home
                    </button>
                    
                    <button
                        onClick={handleViewOrders}
                        className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center gap-2 font-medium"
                    >
                        <FaShoppingBag className="text-lg" />
                        View Order History
                    </button>
                </div>

                {/* Additional Info */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                        You will receive an email confirmation shortly with your order details.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
