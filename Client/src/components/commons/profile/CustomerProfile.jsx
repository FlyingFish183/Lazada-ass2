// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { updateCustomerInfo } from '../../features/customer/customerThunk';
import { parseAddressString, formatAddressForDisplay } from '../../../utils/addressUtils';
import { logout } from "../../features/auth/authSlice.js";
import { clearCustomer } from "../../features/customer/customerSlice.js";
import { resetAll } from "../../../app/store.js";
import UploadStatus from "../UploadStatus.jsx";

const CustomerProfile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { username, img, email, address, phone, status } = useSelector((state) => state.customer);
    const { user } = useSelector((state) => state.auth);
    
    // Local state for editing
    const [isEditing, setIsEditing] = useState(false);
    const [uploadStatus, setUploadStatus] = useState({
        show: false,
        status: 'idle', // 'idle', 'uploading', 'success', 'error'
        message: '',
        progress: 0
    });
    const [formData, setFormData] = useState({
        img: img || "",
        imgFile: null,
        fullname: user?.fullname || "",
        email: email || user?.email || "",
        address: "",
        phone: phone || ""
    });

    // Update form data when Redux state changes
    useEffect(() => {
        // Handle address properly - if it's corrupted as [object Object], start fresh
        let addressValue = '';
        const primaryAddress = address || user?.address;
        
        if (primaryAddress && typeof primaryAddress === 'object' && primaryAddress !== null) {
            // If it's a proper address object, format it
            const parts = [
                primaryAddress.street,
                primaryAddress.district, 
                primaryAddress.city,
                primaryAddress.country
            ].filter(part => part && part.trim() !== '');
            addressValue = parts.join(', ');
        } else if (typeof primaryAddress === 'string' && primaryAddress !== '[object Object]') {
            // If it's a valid string, use it
            addressValue = primaryAddress;
        }
        // If it's [object Object] or invalid, leave empty for manual entry
        
        setFormData({
            img: img || "",
            imgFile: null,
            fullname: user?.fullname || "",
            email: email || user?.email || "",
            address: addressValue,
            phone: phone || ""
        });
    }, [img, email, address, phone, user?.fullname, user?.address, user?.email]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Convert address string back to object for backend
        const parsedAddress = parseAddressString(formData.address);
        
        console.log('Frontend handleSave - formData.address:', formData.address);
        console.log('Frontend handleSave - parsedAddress:', parsedAddress);
        console.log('Frontend handleSave - parsedAddress type:', typeof parsedAddress);
        
        // Create FormData for file upload
        const formDataToSend = new FormData();
        formDataToSend.append('fullname', String(formData.fullname || ''));
        formDataToSend.append('email', String(formData.email || ''));
        formDataToSend.append('phone', String(formData.phone || ''));
        formDataToSend.append('address', JSON.stringify({
            street: String(parsedAddress.street || ''),
            district: String(parsedAddress.district || ''),
            city: String(parsedAddress.city || ''),
            country: String(parsedAddress.country || '')
        }));
        
        // Add image file if selected
        if (formData.imgFile) {
            formDataToSend.append('image', formData.imgFile);
        } else if (formData.img && !formData.img.startsWith('blob:')) {
            // If it's an existing image URL (not a blob), keep it
            formDataToSend.append('img', String(formData.img));
        }
        
        console.log('Frontend handleSave - sending FormData with image file:', formData.imgFile?.name);
        dispatch(updateCustomerInfo(formDataToSend));
        setIsEditing(false);
    };

    const handleCancel = () => {
        // Handle address properly for cancel - same logic as useEffect
        let addressValue = '';
        const primaryAddress = address || user?.address;
        
        if (primaryAddress && typeof primaryAddress === 'object' && primaryAddress !== null) {
            const parts = [
                primaryAddress.street,
                primaryAddress.district, 
                primaryAddress.city,
                primaryAddress.country
            ].filter(part => part && part.trim() !== '');
            addressValue = parts.join(', ');
        } else if (typeof primaryAddress === 'string' && primaryAddress !== '[object Object]') {
            addressValue = primaryAddress;
        }
        
        setFormData({
            img: img || "",
            imgFile: null,
            fullname: user?.fullname || "",
            email: email || user?.email || "",
            address: addressValue,
            phone: phone || ""
        });
        setIsEditing(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                setUploadStatus({
                    show: true,
                    status: 'error',
                    message: 'Please select a valid image file',
                    progress: 0
                });
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setUploadStatus({
                    show: true,
                    status: 'error',
                    message: 'Image size must be less than 5MB',
                    progress: 0
                });
                return;
            }
            
            // Show upload status
            setUploadStatus({
                show: true,
                status: 'uploading',
                message: 'Processing image...',
                progress: 0
            });
            
            // Store the file for upload and create preview
            setFormData(prev => ({
                ...prev,
                imgFile: file,
                img: URL.createObjectURL(file) // For preview
            }));
            
            // Simulate upload progress
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 10;
                setUploadStatus(prev => ({
                    ...prev,
                    progress: Math.min(progress, 90)
                }));
                
                if (progress >= 90) {
                    clearInterval(progressInterval);
                    setUploadStatus({
                        show: true,
                        status: 'success',
                        message: 'Image ready for upload',
                        progress: 100
                    });
                    
                    // Auto-hide after 2 seconds
                    setTimeout(() => {
                        setUploadStatus(prev => ({ ...prev, show: false }));
                    }, 2000);
                }
            }, 100);
        }
    };
    return (
        <div className="container mx-auto py-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-4 text-center">
                My Account (Customer)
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

                {/* Full Name */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="fullname"
                        value={isEditing ? formData.fullname : (user?.fullname || "")}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full border border-gray-300 rounded-md p-2 ${
                            isEditing 
                                ? "text-gray-900 bg-white" 
                                : "text-gray-600 bg-gray-50 cursor-not-allowed"
                        }`}
                    />
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={isEditing ? formData.email : (email || user?.email || "")}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full border border-gray-300 rounded-md p-2 ${
                            isEditing 
                                ? "text-gray-900 bg-white" 
                                : "text-gray-600 bg-gray-50 cursor-not-allowed"
                        }`}
                    />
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
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={isEditing ? (formData.address || "") : formatAddressForDisplay(address || user?.address)}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full border border-gray-300 rounded-md p-2 ${
                            isEditing 
                                ? "text-gray-900 bg-white" 
                                : "text-gray-600 bg-gray-50 cursor-not-allowed"
                        }`}
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
                    {!isEditing ? (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="px-4 py-2 text-sm bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-all duration-200"
                            >
                                Edit Profile
                            </button>
                            <button
                                onClick={() => navigate('/customer/profile/update-password')}
                                className="px-4 py-2 text-sm bg-orange-500 text-white font-medium rounded-md hover:bg-orange-600 transition-all duration-200"
                            >
                                Update Password
                            </button>
                            <button
                                onClick={() => { 
                                    dispatch(clearCustomer()); 
                                    dispatch(logout()); 
                                    dispatch(resetAll()); 
                                    window.location.href = '/';
                                }}
                                className="px-4 py-2 text-sm text-gray-700 font-medium rounded-md shadow-sm border border-gray-300 hover:bg-gray-100 hover:shadow-md transition-all duration-200"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleSave}
                                disabled={status === "loading"}
                                className="px-4 py-2 text-sm bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-all duration-200"
                            >
                                {status === "loading" ? "Saving..." : "Save"}
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-4 py-2 text-sm bg-gray-600 text-white font-medium rounded-md hover:bg-gray-700 transition-all duration-200"
                            >
                                Cancel
                            </button>
                        </>
                    )}
                </div>
            </div>
            
            {/* Upload Status Component */}
            <UploadStatus
                show={uploadStatus.show}
                status={uploadStatus.status}
                message={uploadStatus.message}
                progress={uploadStatus.progress}
                onClose={() => setUploadStatus(prev => ({ ...prev, show: false }))}
            />

        </div>
    );
};

export default CustomerProfile;