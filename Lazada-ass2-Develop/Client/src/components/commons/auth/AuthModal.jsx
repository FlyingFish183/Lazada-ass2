import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { hideSignIn, showSignIn } from "../../features/model/signInSlice";
import { hideSignUp, showSignUp } from "../../features/model/signUpSlice";
import UnifiedLoginForm from "./UnifiedLoginForm.jsx";
import UnifiedSignUpForm from "./UnifiedSignUpForm.jsx";

const AuthModal = ({ isSignInVisible, isSignUpVisible }) => {
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(true);

    useEffect(() => {
        if (isSignInVisible || isSignUpVisible) {
            setShow(true);
            setIsLoginMode(isSignInVisible);
        } else {
            setShow(false);
        }
    }, [isSignInVisible, isSignUpVisible]);

    const handleClose = () => {
        setShow(false);
        if (isLoginMode) {
            dispatch(hideSignIn());
        } else {
            dispatch(hideSignUp());
        }
    };

    const switchToSignUp = () => {
        setIsLoginMode(false);
        dispatch(hideSignIn());
        dispatch(showSignUp());
    };

    const switchToSignIn = () => {
        setIsLoginMode(true);
        dispatch(hideSignUp());
        dispatch(showSignIn());
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div
                className={`
                    w-full max-w-sm p-4 bg-white rounded-lg shadow-lg relative
                    transform transition-all duration-500 ease-out max-h-[90vh] overflow-y-auto
                    ${show ? "translate-y-0 opacity-100" : "translate-y-50 opacity-0"}
                `}
            >
                <button
                    onClick={handleClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
                >
                    ✕
                </button>
                
                {isLoginMode ? (
                    <UnifiedLoginForm 
                        onSwitchToSignUp={switchToSignUp} 
                        onClose={handleClose} 
                    />
                ) : (
                    <UnifiedSignUpForm 
                        onSwitchToSignIn={switchToSignIn} 
                        onClose={handleClose} 
                    />
                )}
            </div>
        </div>
    );
};

export default AuthModal;
