// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice.js";
import { clearShipper } from "../../features/shipper/shipperSlice.js";
import { fetchShipperInfo, updateShipperProfile } from "../../features/shipper/shipperThunk.js";
import { resetAll } from "../../../app/store.js";
import { formatAddressForDisplay, parseAddressString } from "../../../utils/addressUtils.js";
import UpdatePassword from "./UpdatePassword.jsx";
import UploadStatus from "../UploadStatus.jsx";

const ShipperProfile = () => {
    const dispatch = useDispatch();
    const shipperState = useSelector((state) => state.shipper);
    
    // Local state for editing - must be at top level
    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [uploadStatus, setUploadStatus] = useState({
        show: false,
        status: 'idle', // 'idle', 'uploading', 'success', 'error'
        message: '',
        progress: 0
    });
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        image: "",
        imageFile: null,
        address: "",
        phone: "",
        vehicleType: "",
        licensePlate: ""
    });

    // Extract values with defaults to avoid destructuring undefined
    const username = shipperState?.username || "";
    const fullname = shipperState?.fullname || "";
    const email = shipperState?.email || "";
    const image = shipperState?.image || "";
    const address = shipperState?.address || null;
    const phone = shipperState?.phone || "";
    const hub = shipperState?.hub || "";
    const status = shipperState?.status || "idle";

    // Memoize vehicleInfo to prevent useEffect dependency issues
    const vehicleInfo = useMemo(() => 
        shipperState?.vehicleInfo || { vehicleType: "", licensePlate: "" }, 
        [shipperState?.vehicleInfo]
    );

    // Fetch shipper info on component mount
    useEffect(() => {
        dispatch(fetchShipperInfo());
    }, [dispatch]);

    // Update form data when Redux state changes
    useEffect(() => {
        if (shipperState) {
            setFormData({
                fullname: fullname || "",
                email: email || "",
                image: image || "",
                imageFile: null,
                address: formatAddressForDisplay(address) || "",
                phone: phone || "",
                vehicleType: vehicleInfo?.vehicleType || "",
                licensePlate: vehicleInfo?.licensePlate || ""
            });
        }
    }, [fullname, email, image, address, phone, vehicleInfo, shipperState]);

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

    const handleSave = async () => {
        try {
            // Show upload status
            setUploadStatus({
                show: true,
                status: 'uploading',
                message: 'Saving profile...',
                progress: 0
            });

            // Convert address string back to object for backend
            const parsedAddress = parseAddressString(formData.address);
            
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
            formDataToSend.append('vehicleInfo', JSON.stringify({
                vehicleType: String(formData.vehicleType || ''),
                licensePlate: String(formData.licensePlate || '')
            }));
            
            // Add image file if selected
            if (formData.imageFile) {
                formDataToSend.append('image', formData.imageFile);
            } else if (formData.image && !formData.image.startsWith('blob:')) {
                // If it's an existing image URL (not a blob), keep it
                formDataToSend.append('image', String(formData.image));
            }
            
            console.log('Saving shipper profile with FormData, image file:', formData.imageFile?.name);
            
            // Simulate progress
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 20;
                setUploadStatus(prev => ({
                    ...prev,
                    progress: Math.min(progress, 80)
                }));
            }, 200);
            
            const result = await dispatch(updateShipperProfile(formDataToSend));
            
            clearInterval(progressInterval);
            
            if (result.type.endsWith('/fulfilled')) {
                setUploadStatus({
                    show: true,
                    status: 'success',
                    message: 'Profile updated successfully!',
                    progress: 100
                });
                setIsEditing(false);
                
                // Auto-hide after 3 seconds
                setTimeout(() => {
                    setUploadStatus(prev => ({ ...prev, show: false }));
                }, 3000);
            } else if (result.type.endsWith('/rejected')) {
                console.error('Profile update failed:', result.payload);
                const errorMessage = typeof result.payload === 'string' ? result.payload : 
                                   result.payload?.message || 'Unknown error occurred';
                setUploadStatus({
                    show: true,
                    status: 'error',
                    message: `Failed to update profile: ${errorMessage}`,
                    progress: 0
                });
            }
        } catch (error) {
            console.error('Profile update error:', error);
            setUploadStatus({
                show: true,
                status: 'error',
                message: 'Failed to update profile. Please try again.',
                progress: 0
            });
        }
    };

    const handleCancel = () => {
        setFormData({
            fullname: fullname || "",
            email: email || "",
            image: image || "",
            imageFile: null,
            address: formatAddressForDisplay(address) || "",
            phone: phone || "",
            vehicleType: vehicleInfo?.vehicleType || "",
            licensePlate: vehicleInfo?.licensePlate || ""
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
                imageFile: file,
                image: URL.createObjectURL(file) // For preview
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

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearShipper());
        dispatch(resetAll());
    };

    // Show password update component if requested
    if (showPasswordForm) {
        return <UpdatePassword userType="shipper" onCancel={() => setShowPasswordForm(false)} />;
    }

    return (
        <div className="container mx-auto py-4 px-4">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Shipper Profile
                </h2>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center relative">
                                {(isEditing ? formData.image : image) ? (
                                    <img 
                                        src={isEditing ? formData.image : image} 
                                        alt="Profile" 
                                        className="w-14 h-14 rounded-full object-cover" 
                                    />
                                ) : (
                                    <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center">
                                        <span className="text-gray-600 text-xl font-bold">
                                            {(isEditing ? formData.fullname : fullname) ? 
                                                (isEditing ? formData.fullname : fullname).charAt(0).toUpperCase() : 'S'}
                                        </span>
                                    </div>
                                )}
                                {isEditing && (
                                    <label
                                        htmlFor="shipper-file-upload"
                                        className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-2 cursor-pointer shadow-md hover:bg-blue-700 transition-colors"
                                        title="Change Photo"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </label>
                                )}
                                <input
                                    id="shipper-file-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </div>
                            <div className="text-white">
                                <h3 className="text-xl font-semibold">{fullname || 'Shipper Name'}</h3>
                                <p className="text-blue-100">@{username}</p>
                                <p className="text-blue-100 text-sm">{hub || 'No hub assigned'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3 mb-6">
                            {!isEditing ? (
                                <>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
                                    >
                                        Edit Profile
                                    </button>
                                    <button
                                        onClick={() => setShowPasswordForm(true)}
                                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 font-medium"
                                    >
                                        Change Password
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors duration-200 font-medium"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={handleSave}
                                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 font-medium"
                                    >
                                        Save Changes
                                    </button>
                                    <button
                                        onClick={handleCancel}
                                        className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200 font-medium"
                                    >
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Information */}
                            <div className="space-y-4">
                                <h4 className="text-lg font-semibold text-gray-800 border-b pb-2">Personal Information</h4>
                                
                                {/* Full Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="fullname"
                                        value={isEditing ? formData.fullname : (fullname || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={isEditing ? formData.email : (email || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={isEditing ? formData.phone : (phone || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                    />
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Address
                                    </label>
                                    <textarea
                                        name="address"
                                        rows="3"
                                        value={isEditing ? formData.address : (formatAddressForDisplay(address) || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 resize-none ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                        placeholder="Street, District, City, Country"
                                    />
                                </div>
                            </div>

                            {/* Work Information */}
                            <div className="space-y-4">
                                <h4 className="text-lg font-semibold text-gray-800 border-b pb-2">Work Information</h4>
                                
                                {/* Hub */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Assigned Hub
                                    </label>
                                    <input
                                        type="text"
                                        value={hub || "Not assigned"}
                                        disabled
                                        className="w-full border border-gray-200 rounded-md p-3 text-gray-600 bg-gray-50 cursor-not-allowed"
                                    />
                                </div>

                                {/* Vehicle Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Vehicle Type
                                    </label>
                                    <input
                                        type="text"
                                        name="vehicleType"
                                        value={isEditing ? formData.vehicleType : (vehicleInfo?.vehicleType || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                        placeholder="e.g., Motorcycle, Car, Van"
                                    />
                                </div>

                                {/* License Plate */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        License Plate
                                    </label>
                                    <input
                                        type="text"
                                        name="licensePlate"
                                        value={isEditing ? formData.licensePlate : (vehicleInfo?.licensePlate || "")}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={`w-full border rounded-md p-3 transition-colors duration-200 ${
                                            isEditing 
                                                ? "border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                                : "border-gray-200 text-gray-600 bg-gray-50 cursor-not-allowed"
                                        }`}
                                        placeholder="e.g., 59A1-12345"
                                    />
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        <div className={`w-3 h-3 rounded-full ${
                                            status === 'active' ? 'bg-green-500' : 
                                            status === 'busy' ? 'bg-yellow-500' : 
                                            'bg-gray-400'
                                        }`}></div>
                                        <span className="text-gray-700 capitalize">{status}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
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

export default ShipperProfile;