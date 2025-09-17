// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authThunk.js";
import { fetchCustomerInfo } from "../features/customer/customerThunk.js";
import { fetchSellerInfo } from "../features/shop/shopThunk.js";
import { fetchShipperInfo } from "../features/shipper/shipperThunk.js";
import { hideSignIn } from "../features/model/signInSlice.js";

const SignInForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, role, error, user, isAuthenticated } = useSelector((state) => state.auth);
    

    const [form, setForm] = useState({ username: "", password: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form submitted with:', form);
        console.log('Dispatching loginUser...');
        
        try {
            const result = await dispatch(loginUser(form));
            console.log('Login dispatch result:', result);
        } catch (error) {
            console.error('Login dispatch error:', error);
        }
    };

    // Redirect when login is successful and fetch role-specific data
    useEffect(() => {
        console.log('SignInForm useEffect:', { status, role, user, isAuthenticated });
        
        if (status === "succeeded" && isAuthenticated && user?.role) {
            const userRole = user.role;
            console.log('Processing login success for role:', userRole);

            // Hide the sign-in modal
            dispatch(hideSignIn());
            
            // Dispatch role-specific data fetching
            switch (userRole) {
                case "customer":
                    dispatch(fetchCustomerInfo());
                    console.log('Customer login processed - fetching customer info');
                    // Customer stays on current page or goes to home
                    break;
                case "seller":
                    dispatch(fetchSellerInfo());
                    console.log('Navigating to seller dashboard');
                    navigate("/seller/products");
                    break;
                case "shipper":
                    dispatch(fetchShipperInfo());
                    console.log('Navigating to shipper dashboard');
                    navigate("/shipper/dashboard");
                    break;
                default:
                    console.warn(`Unknown role: ${userRole}`);
                    break;
            }
        }
    }, [status, isAuthenticated, user, role, navigate, dispatch]);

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
