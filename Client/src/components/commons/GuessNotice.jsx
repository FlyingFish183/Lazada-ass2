// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import {useEffect, useState} from "react";
import {showSignUp} from "../features/model/signUpSlice.js";
import {showSignIn} from "../features/model/signInSlice.js";
import {useDispatch} from "react-redux";
import {hideGuessNotice} from "../features/model/guessNoticeSlice.js";

const GuessNotice = () => {
    const dispatch = useDispatch()
    const [show, setShow] = useState(false);

    const handleClose = () => {
        dispatch(hideGuessNotice())
    }
    const handleSignIn = () => {
        dispatch(hideGuessNotice())
        dispatch(showSignIn())
    }
    const handleSignUp = () => {
        dispatch(hideGuessNotice())
        dispatch(showSignUp())
    }

    useEffect(() => {
        // Trigger animation when component mounts
        setShow(true);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div
                className={`
                    w-full max-w-sm md:max-w-md lg:max-w-lg 
                    p-6 bg-white rounded-lg shadow-lg md:p-8 lg:p-10 relative
                    transform transition-all duration-500 ease-out
                    ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
                `}
            >
                {/* Close button */}
                <button
                    onClick={handleClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
                >
                    ✕
                </button>

                {/* Centered image */}
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLyduGucMG_RcKIMIXXbYRjXuxfpKYjeAVnQ&s"
                    alt="notification"
                    className="h-[100px] mx-auto block object-contain mb-4"
                />

                {/* Text */}
                <p className="text-center text-gray-500 mb-4">
                    Login to view details
                </p>

                {/* Buttons */}
                <div className="flex flex-row gap-2 w-full">
                    <button
                        onClick={handleSignUp}
                        className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors"
                    >
                        Sign up
                    </button>
                    <button
                        onClick={handleSignIn}
                        className="bg-orange-300 hover:bg-orange-500 text-white py-2 px-4 rounded flex-1 transition-colors"
                    >
                        Log in
                    </button>
                </div>
            </div>
        </div>
    )
}

export default GuessNotice
