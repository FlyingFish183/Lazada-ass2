// FormContent.jsx (just the form UI)
const FormContent = () => (
    <>
        <h2 className="text-2xl font-bold text-center mb-6 md:text-3xl text-black/68 ">Log In</h2>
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

        </form>
    </>
);

export default FormContent;
