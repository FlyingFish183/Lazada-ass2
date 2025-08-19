import {useEffect, useState} from "react";

const LoginForm = ({ onClose }) => {

    const [show, setShow] = useState(false);

    useEffect(() => {
        // Trigger animation when component mounts
        setShow(true);
    }, []);


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div  className={`
                    w-full max-w-md p-6 bg-white rounded-lg shadow-lg md:p-8 lg:p-10 relative
                    transform transition-all duration-500 ease-out
                    ${show ? "translate-y-0 opacity-100" : "translate-y-50 opacity-0"}
                `}>
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
                >
                    ✕
                </button>
                <h2 className="text-2xl font-bold text-center mb-6 md:text-3xl">Password</h2>
                <p className="text-center text-gray-500 mb-4 md:text-lg">Phone Number</p>
                <form className="space-y-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Please enter your Phone or Email"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                    </div>
                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Please enter your password"
                            className="w-full p-2 border rounded md:p-3 lg:p-4"
                        />
                        <button type="button" className="absolute right-2 top-2 text-gray-500 md:right-3 md:top-3">
                            👁️
                        </button>
                    </div>
                    <a href="#" className="text-blue-500 text-sm block text-right md:text-base">Forgot password?</a>
                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white p-2 rounded md:p-3 lg:p-4 hover:bg-orange-600"
                    >
                        LOGIN
                    </button>
                    <p className="text-center text-sm md:text-base">
                        Don't have an account? <a href="#" className="text-blue-500 hover:underline">Sign up</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;