// SignUpContent.jsx
const SignUpContent = () => (
    <>
        <h2 className="text-2xl font-bold text-center mb-6 md:text-3xl">Create Account</h2>
        <p className="text-center text-gray-500 mb-4 md:text-lg">Sign up with your details</p>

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


        </form>
    </>
);

export default SignUpContent;
