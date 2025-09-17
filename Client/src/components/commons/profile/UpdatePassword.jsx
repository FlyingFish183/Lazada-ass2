// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateCustomerPassword } from "../../features/customer/customerThunk.js";
import { updateShipperPassword } from "../../features/shipper/shipperThunk.js";
import { updateSellerPassword } from "../../features/shop/shopThunk.js";

const UpdatePassword = ({ userType = "customer", onCancel }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    // Select the appropriate state based on user type
    const customerState = useSelector((state) => state.customer);
    const shipperState = useSelector((state) => state.shipper);
    const shopState = useSelector((state) => state.shop);
    
    let status, error;
    if (userType === "shipper") {
        status = shipperState.status;
        error = shipperState.error;
    } else if (userType === "seller") {
        status = shopState.sellerStatus;
        error = shopState.error;
    } else {
        status = customerState.status;
        error = customerState.error;
    }
    
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    
    const [formErrors, setFormErrors] = useState({});
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error for this field when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const validateForm = () => {
        const errors = {};
        
        if (!formData.currentPassword) {
            errors.currentPassword = "Current password is required";
        }
        
        if (!formData.newPassword) {
            errors.newPassword = "New password is required";
        } else if (formData.newPassword.length < 6) {
            errors.newPassword = "Password must be at least 6 characters long";
        }
        
        if (!formData.confirmPassword) {
            errors.confirmPassword = "Please confirm your new password";
        } else if (formData.newPassword !== formData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }
        
        if (formData.currentPassword === formData.newPassword) {
            errors.newPassword = "New password must be different from current password";
        }
        
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        try {
            let updateAction;
            if (userType === "shipper") {
                updateAction = updateShipperPassword;
            } else if (userType === "seller") {
                updateAction = updateSellerPassword;
            } else {
                updateAction = updateCustomerPassword;
            }
            
            const result = await dispatch(updateAction({
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            }));
            
            console.log("Password update result:", result);
            
            if (result.type.endsWith('/fulfilled')) {
                alert("Password updated successfully!");
                // Reset form
                setFormData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: ""
                });
                if (onCancel) {
                    onCancel(); // Close the form if onCancel is provided
                } else {
                    navigate(`/${userType}/profile`);
                }
            } else if (result.type.endsWith('/rejected')) {
                console.error("Password update failed:", result.payload);
                // Error will be displayed via the error state from Redux
            }
        } catch (error) {
            console.error("Password update error:", error);
        }
    };

    return (
        <div className="container mx-auto py-4">
            <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-md shadow-sm p-4 sm:p-6">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-800 text-center">Update Password</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Current Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Current Password *
                        </label>
                        <div className="relative">
                            <input
                                type={showPasswords.current ? "text" : "password"}
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleInputChange}
                                className={`w-full border rounded-md p-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    formErrors.currentPassword ? "border-red-500" : "border-gray-300"
                                }`}
                                placeholder="Enter your current password"
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("current")}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showPasswords.current ? "👁️" : "👁️‍🗨️"}
                            </button>
                        </div>
                        {formErrors.currentPassword && (
                            <p className="text-red-500 text-sm mt-1">{formErrors.currentPassword}</p>
                        )}
                    </div>

                    {/* New Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            New Password *
                        </label>
                        <div className="relative">
                            <input
                                type={showPasswords.new ? "text" : "password"}
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleInputChange}
                                className={`w-full border rounded-md p-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    formErrors.newPassword ? "border-red-500" : "border-gray-300"
                                }`}
                                placeholder="Enter your new password"
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("new")}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showPasswords.new ? "👁️" : "👁️‍🗨️"}
                            </button>
                        </div>
                        {formErrors.newPassword && (
                            <p className="text-red-500 text-sm mt-1">{formErrors.newPassword}</p>
                        )}
                        <p className="text-gray-500 text-xs mt-1">Password must be at least 6 characters long</p>
                    </div>

                    {/* Confirm New Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Confirm New Password *
                        </label>
                        <div className="relative">
                            <input
                                type={showPasswords.confirm ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className={`w-full border rounded-md p-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    formErrors.confirmPassword ? "border-red-500" : "border-gray-300"
                                }`}
                                placeholder="Confirm your new password"
                            />
                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("confirm")}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showPasswords.confirm ? "👁️" : "👁️‍🗨️"}
                            </button>
                        </div>
                        {formErrors.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">{formErrors.confirmPassword}</p>
                        )}
                    </div>

                    {/* Error Display */}
                    {status === "failed" && error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                            <strong>Error:</strong> {error}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-center space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={() => {
                                if (onCancel) {
                                    onCancel();
                                } else {
                                    navigate(`/${userType}/profile`);
                                }
                            }}
                            className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-700 transition-all duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className={`px-6 py-2 font-semibold rounded-md transition-all duration-200 ${
                                status === "loading"
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700"
                            } text-white`}
                        >
                            {status === "loading" ? "Updating..." : "Save"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdatePassword;
