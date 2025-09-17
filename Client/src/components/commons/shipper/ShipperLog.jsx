// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import SignInContent from "../SignInForm.jsx";
import SignUpContent from "../SignUpForm.jsx";
import SignUpSuccess from "../SignUpSuccess.jsx";
import {useState} from "react";

const ShipperLog = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    
    const handleSignUpSuccess = () => {
        setShowSuccess(true);
    };
    
    const handleContinueToSignIn = () => {
        setShowSuccess(false);
        setIsSignUp(false);
    };

    return (
        <div className="flex flex-col lg:flex-row items-center justify-between
                        gap-12 lg:gap-20 mx-auto px-6 lg:px-12 py-12
                        max-w-7xl">

            {/* Left content */}
            <div className="lg:max-w-lg text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
                    📦 Your Partner in Shipping Success
                </h2>
                <p className="text-lg lg:text-xl mb-6">
                    Simplify deliveries, save time, and manage everything in one place.
                </p>
                <img
                    src="https://deo.shopeemobile.com/shopee/shopee-buyeruserfetoc-live-sg/assets/9019759f347a781f.png"
                    alt="seller"
                    className="w-60 sm:w-72 lg:w-160 mx-auto lg:mx-0"
                />
            </div>

            {/* Right content (toggle between SignIn, SignUp, and Success) */}
            <div className="bg-white p-8 lg:p-12 rounded-xl shadow-lg w-full max-w-md">
                {showSuccess ? (
                    <SignUpSuccess onContinue={handleContinueToSignIn} />
                ) : isSignUp ? (
                    <SignUpContent 
                        defaultRole="shipper" 
                        hideRoleSelect={true} 
                        onSuccess={handleSignUpSuccess}
                    />
                ) : (
                    <SignInContent />
                )}

                <div className="mt-4 text-center">
                    {isSignUp ? (
                        <p>
                            Already have an account?{" "}
                            <button
                                onClick={() => setIsSignUp(false)}
                                className="text-blue-600 font-medium hover:underline"
                            >
                                Sign in
                            </button>
                        </p>
                    ) : (
                        <p className=" text-gray-500 lg:text-s">
                            Don’t have an account?{" "}
                            <button
                                onClick={() => setIsSignUp(true)}
                                className="text-blue-600 font-medium hover:underline"
                            >
                                Sign up
                            </button>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShipperLog;
