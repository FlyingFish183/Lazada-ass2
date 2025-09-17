// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useEffect, useState } from "react";
import { FaExclamationCircle, FaTimes, FaRedo } from "react-icons/fa";

const SignUpError = ({ error, onRetry, onClose }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
    }, []);

    const handleClose = () => {
        setShow(false);
        setTimeout(() => {
            if (onClose) onClose();
        }, 300);
    };

    const handleRetry = () => {
        setShow(false);
        setTimeout(() => {
            if (onRetry) onRetry();
        }, 300);
    };

    // Parse error message to make it more user-friendly
    const getErrorMessage = (error) => {
        if (!error) return "An unexpected error occurred. Please try again.";
        
        const errorStr = error.toString().toLowerCase();
        
        if (errorStr.includes('username') && errorStr.includes('already')) {
            return "This username is already taken. Please choose a different username.";
        }
        if (errorStr.includes('email') && errorStr.includes('already')) {
            return "This email is already registered. Please use a different email or try signing in.";
        }
        if (errorStr.includes('network') || errorStr.includes('fetch')) {
            return "Network error. Please check your internet connection and try again.";
        }
        if (errorStr.includes('server') || errorStr.includes('500')) {
            return "Server error. Please try again in a few moments.";
        }
        if (errorStr.includes('validation') || errorStr.includes('invalid')) {
            return "Invalid information provided. Please check your details and try again.";
        }
        
        return error.toString();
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

                {/* Error Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                        <FaExclamationCircle className="w-12 h-12 text-red-500" />
                    </div>
                </div>

                {/* Error Message */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Sign Up Failed
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {getErrorMessage(error)}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col space-y-3">
                    <button
                        onClick={handleRetry}
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 group"
                    >
                        <FaRedo className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                        <span>Try Again</span>
                    </button>
                    
                    <button
                        onClick={handleClose}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-all duration-200"
                    >
                        Close
                    </button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-red-100 rounded-full opacity-20"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-orange-100 rounded-full opacity-20"></div>
            </div>
        </div>
    );
};

export default SignUpError;
