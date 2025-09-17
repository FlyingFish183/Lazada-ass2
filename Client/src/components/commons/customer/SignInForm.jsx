// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// SignInForm.jsx (modal style wrapper)
import { useEffect, useState } from "react";
import FormContent from "../SignInForm.jsx";
import {useDispatch} from "react-redux";
import {hideSignIn, showSignIn} from "../../features/model/signInSlice.js";
import {hideSignUp, showSignUp} from "../../features/model/signUpSlice.js";

const SignInForm = () => {

    const switchToSignUp = () => {
        dispatch(hideSignIn())
        dispatch(showSignUp())
    }
    const dispatch = useDispatch()
    const [show, setShow] = useState(false);
    useEffect(() => setShow(true), []);
    const handleClose = () => {
        dispatch(hideSignIn())
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div
                className={`
          w-full max-w-md p-6 bg-white rounded-lg shadow-lg relative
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
                <FormContent />

                <p className="mt-4 text-sm text-gray-600 text-center">
                    Don’t have an account?{" "}
                    <button
                        className="text-blue-600 font-medium hover:underline focus:outline-none"
                        onClick={switchToSignUp}
                    >
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignInForm;
