import { useEffect, useState } from "react";

const SignUpForm = ({ onClose }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        // Trigger animation when component mounts
        setShow(true);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-black/50 backdrop-blur-sm">
            <div
                className={`
                    w-full max-w-md p-6 bg-white rounded-lg shadow-lg md:p-8 lg:p-10 relative
                    transform transition-all duration-500 ease-out
                    ${show ? "translate-y-0 opacity-100" : "translate-y-50 opacity-0"}
                `}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
                >
                    ✕
                </button>

                {/* Title */}
                <h2 className="text-2xl font-bold text-center mb-6 md:text-3xl">Create Account</h2>
                <p className="text-center text-gray-500 mb-4 md:text-lg">Sign up with your details</p>

                {/* Form */}
                <form className="space-y-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Phone Number or Email"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                    </div>

                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                        <button type="button" className="absolute right-2 top-2 text-gray-500 md:right-3 md:top-3">
                            👁️
                        </button>
                    </div>

                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                        <button type="button" className="absolute right-2 top-2 text-gray-500 md:right-3 md:top-3">
                            👁️
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white p-2 rounded md:p-3 lg:p-4 hover:bg-orange-600"
                    >
                        SIGN UP
                    </button>

                    <p className="text-center text-sm md:text-base">
                        Already have an account?{" "}
                        <a href="#" className="text-blue-500 hover:underline">Login</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignUpForm;
