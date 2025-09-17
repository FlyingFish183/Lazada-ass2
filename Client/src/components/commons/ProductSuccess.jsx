// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

const ProductSuccess = ({ message = "Product added successfully!", onClose, autoClose = true, duration = 3000 }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
        
        if (autoClose) {
            const timer = setTimeout(() => {
                handleClose();
            }, duration);
            
            return () => clearTimeout(timer);
        }
    }, [autoClose, duration]);

    const handleClose = () => {
        setShow(false);
        setTimeout(() => {
            if (onClose) onClose();
        }, 300);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div
                className={`
                    w-full max-w-md p-8 bg-white rounded-xl shadow-2xl relative
                    transform transition-all duration-500 ease-out
                    ${show ? "translate-y-0 opacity-100 scale-100" : "translate-y-8 opacity-0 scale-95"}
                `}
            >
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                    <FaTimes className="w-5 h-5" />
                </button>

                {/* Success Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <FaCheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                </div>

                {/* Success Message */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Success!
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {message}
                    </p>
                </div>

                {/* Action Button */}
                <button
                    onClick={handleClose}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
                >
                    Continue
                </button>

                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-green-100 rounded-full opacity-20"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-emerald-100 rounded-full opacity-20"></div>
            </div>
        </div>
    );
};

export default ProductSuccess;
