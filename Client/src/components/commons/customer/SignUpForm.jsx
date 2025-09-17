// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// SignUpForm.jsx
import { useEffect, useState } from "react";
import SignUpContent from "../SignUpForm.jsx";
import SignUpSuccess from "../SignUpSuccess.jsx";
import {useDispatch} from "react-redux";
import {hideSignUp} from "../../features/model/signUpSlice.js";
import {showSignIn} from "../../features/model/signInSlice.js";

const SignUpForm = () => {
    const dispatch = useDispatch()
    const [show, setShow] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    
    useEffect(() => setShow(true), []);
    
    const handleClose = () => {
        dispatch(hideSignUp())
    }
    
    const switchToSignIn = () => {
        dispatch(hideSignUp())
        dispatch(showSignIn())
    }
    
    const handleSuccessContinue = () => {
        setShowSuccess(false);
        dispatch(hideSignUp());
        setTimeout(() => {
            dispatch(showSignIn());
        }, 100);
    }
    return (
        <>
            {showSuccess ? (
                <SignUpSuccess onContinue={handleSuccessContinue} />
            ) : (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div
                        className={`
                  w-full max-w-md max-h-[90vh] overflow-y-auto p-6 bg-white rounded-lg shadow-lg relative
                  transform transition-all duration-500 ease-out
                  ${show ? "translate-y-0 opacity-100" : "translate-y-50 opacity-0"}
                `}
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
                        >
                            ✕
                        </button>
                        <SignUpContent 
                            defaultRole="customer" 
                            hideRoleSelect={true} 
                            onSuccess={() => setShowSuccess(true)}
                        />
                        <div className="mt-6 pb-2 text-sm text-gray-600 text-center">
                            Already have an account?{" "}
                            <button
                                className="text-blue-600 font-medium hover:underline focus:outline-none"
                                onClick={switchToSignIn}
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SignUpForm;
