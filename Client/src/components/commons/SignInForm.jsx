import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authThunk.js";
import {hideSignIn} from "../features/model/signInSlice.js";
import {fetchCustomerInfo} from "../features/customer/customerThunk.js";

const SignInForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, role, error } = useSelector((state) => state.auth);

    const [form, setForm] = useState({ username: "", password: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(form));
    };

    // Redirect when login is successful
    useEffect(() => {
        if (status === "succeeded" && role) {
            if (role === "customer") {
                dispatch(fetchCustomerInfo())
                dispatch(hideSignIn())
            } else if (role === "seller") {
                navigate("/seller/products");
            } else if (role === "shipper") {
                navigate("/shipper/dashboard");
            }
        }
    }, [status, role, navigate, dispatch]);

    return (
        <div className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4">Sign In</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2"
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2"
                />
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white rounded px-3 py-2 hover:bg-blue-600"
                >
                    {status === "loading" ? "Signing in..." : "Sign In"}
                </button>
            </form>

            {status === "failed" && (
                <p className="text-red-500 mt-2">{error}</p>
            )}
        </div>
    );
};

export default SignInForm;
