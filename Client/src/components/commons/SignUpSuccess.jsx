// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { hideSignUp } from "../features/model/signUpSlice.js";
import { showSignIn } from "../features/model/signInSlice.js";

const SignUpSuccess = ({ onContinue }) => {
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
    }, []);

    const handleContinue = () => {
        setShow(false);
        setTimeout(() => {
            // First hide the sign-up modal
            dispatch(hideSignUp());
            // Then show the sign-in modal after a short delay
            setTimeout(() => {
                dispatch(showSignIn());
            }, 100);
            if (onContinue) onContinue();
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
                {/* Success Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <FaCheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                </div>

                {/* Success Message */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Sign Up Successful!
                    </h2>
                    <p className="text-gray-600">
                        Your account has been created successfully. You can now sign in to access your account.
                    </p>
                </div>

                {/* Continue Button */}
                <button
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                    <span>Continue to Sign In</span>
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-green-100 rounded-full opacity-20"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-blue-100 rounded-full opacity-20"></div>
            </div>
        </div>
    );
};

export default SignUpSuccess;
