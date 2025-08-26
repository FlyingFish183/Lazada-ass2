// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice.js";
import { clearShipper } from "../../features/shipper/shipperSlice.js";
import { updateShipperInfo } from "../../features/shipper/shipperThunk.js";
import { resetAll } from "../../../app/store.js";

const ShipperProfile = () => {
    const dispatch = useDispatch();
    const shipperState = useSelector((state) => state.shipper);
    
    // Local state for editing - must be at top level
    const [isEditing, setIsEditing] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        img: "",
        address: "",
        phone: ""
    });

    // Extract values with defaults to avoid destructuring undefined
    const username = shipperState?.username || "";
    const img = shipperState?.img || "";
    const address = shipperState?.address || "";
    const phone = shipperState?.phone || "";
    const password = shipperState?.password || "";
    const shippingHub = shipperState?.shippingHub || "";
    const status = shipperState?.status || "idle";

    // Update form data when Redux state changes
    useEffect(() => {
        if (shipperState) {
            setFormData({
                img: img || "",
                address: address || "",
                phone: phone || ""
            });
        }
    }, [img, address, phone, shipperState]);

    // Handle case where shipper state might be undefined
    if (!shipperState) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg text-gray-600">Loading shipper data...</div>
            </div>
        );
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = () => {
        dispatch(updateShipperInfo({
            token: "dummy-token", // In real app, get from auth state
            updatedInfo: formData
        }));
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({
            img: img || "",
            address: address || "",
            phone: phone || ""
        });
        setIsEditing(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setFormData(prev => ({
                    ...prev,
                    img: e.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearShipper());
        dispatch(resetAll());
    };

    return (
        <div className="container mx-auto py-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-4 text-center">
                My Account (Shipper)
            </h2>

            <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-md shadow-sm p-4 sm:p-6">

                {/* Profile Image */}
                <div className="flex flex-col items-center mb-4">
                    <img
                        src={formData.img || img || "profile.jpg"}
                        alt="Profile"
                        className="w-24 h-24 rounded-full mb-3 object-cover"
                    />
                    {isEditing && (
                        <>
                            <label
                                htmlFor="file-upload"
                                className="px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-all duration-200"
                            >
                                Upload Image
                            </label>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </>
                    )}
                </div>

                {/* Username */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Username
                    </label>
                    <input
                        type="text"
                        value={username || ""}
                        disabled
                        className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed"
                    />
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={showPassword ? (password || "") : "••••••••"}
                            disabled
                            className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? "👁️" : "👁️‍🗨️"}
                        </button>
                    </div>
                </div>

                {/* Phone */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone
                    </label>
                    <input
                        type="text"
                        name="phone"
                        value={isEditing ? formData.phone : (phone || "")}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full border border-gray-300 rounded-md p-2 ${
                            isEditing 
                                ? "text-gray-900 bg-white" 
                                : "text-gray-600 bg-gray-50 cursor-not-allowed"
                        }`}
                    />
                </div>

                {/* Address */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={isEditing ? formData.address : (address || "")}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full border border-gray-300 rounded-md p-2 ${
                            isEditing 
                                ? "text-gray-900 bg-white" 
                                : "text-gray-600 bg-gray-50 cursor-not-allowed"
                        }`}
                    />
                </div>

                {/* Shipping Hub (read-only) */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Shipping Hub
                    </label>
                    <input
                        type="text"
                        value={shippingHub || ""}
                        disabled
                        className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed"
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center gap-3">
                    {!isEditing ? (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-all duration-200"
                            >
                                Edit Profile
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-6 py-2 text-gray-700 font-semibold rounded-md shadow-sm border border-transparent hover:scale-102 hover:bg-gray-200 hover:shadow-md transition-all duration-200"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleSave}
                                disabled={status === "loading"}
                                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 disabled:opacity-50 transition-all duration-200"
                            >
                                {status === "loading" ? "Saving..." : "Save"}
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-700 transition-all duration-200"
                            >
                                Cancel
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShipperProfile;