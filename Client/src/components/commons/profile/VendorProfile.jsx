// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice.js";
import { clearSeller } from "../../features/shop/shopInforSlice.js";
import { updateSellerInfo, fetchSellerInfo } from "../../features/shop/shopThunk.js";
import { resetAll } from "../../../app/store.js";
import { parseAddressString, formatAddressForDisplay } from "../../../utils/addressUtils";

const VendorProfile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { username, img, address, phone, businessName, businessDescription, sellerStatus } = useSelector((state) => state.shop);
    
    // Local state for editing
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        img: img || "",
        imgFile: null,
        address: "",
        phone: phone || "",
        businessName: businessName || "",
        businessDescription: businessDescription || ""
    });

    // Fetch seller info on component mount
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        
        // Only fetch if we haven't loaded data yet and have a token
        if (token && sellerStatus === "idle") {
            dispatch(fetchSellerInfo());
        }
    }, [dispatch, sellerStatus]);

    // Update form data when Redux state changes
    useEffect(() => {
        console.log('VendorProfile: Redux state changed:', { img, address, phone, businessName, businessDescription, sellerStatus });
        
        // Handle address properly - if it's corrupted as [object Object], start fresh
        let addressValue = '';
        
        if (address && typeof address === 'object' && address !== null) {
            // If it's a proper address object, format it
            const parts = [
                address.street,
                address.district, 
                address.city,
                address.country
            ].filter(part => part && part.trim() !== '');
            addressValue = parts.join(', ');
        } else if (typeof address === 'string' && address !== '[object Object]') {
            // If it's a valid string, use it
            addressValue = address;
        }
        // If it's [object Object] or invalid, leave empty for manual entry
        
        const newFormData = {
            img: img || "",
            imgFile: null,
            address: addressValue,
            phone: phone || "",
            businessName: businessName || "",
            businessDescription: businessDescription || ""
        };
        
        console.log('VendorProfile: Setting form data to:', newFormData);
        setFormData(newFormData);
    }, [img, address, phone, businessName, businessDescription]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async () => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            alert('No authentication token found. Please log in again.');
            return;
        }
        
        // Basic validation
        if (formData.phone && (formData.phone.length < 10 || formData.phone.length > 15)) {
            alert('Phone number must be between 10-15 characters');
            return;
        }
        
        if (formData.businessDescription && formData.businessDescription.length > 500) {
            alert('Business description must be less than 500 characters');
            return;
        }
        
        // Convert address string back to object for backend
        const parsedAddress = parseAddressString(formData.address);
        
        console.log('Frontend handleSave - formData.address:', formData.address);
        console.log('Frontend handleSave - parsedAddress:', parsedAddress);
        console.log('Frontend handleSave - parsedAddress type:', typeof parsedAddress);
        
        // Create FormData for file upload
        const formDataToSend = new FormData();
        formDataToSend.append('phone', String(formData.phone || ''));
        formDataToSend.append('businessDescription', String(formData.businessDescription || ''));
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
        
        try {
            const result = await dispatch(updateSellerInfo({
                token: token,
                updatedInfo: formDataToSend
            }));
            
            console.log('Frontend handleSave - dispatch result:', result);
            
            if (result.type.endsWith('/fulfilled')) {
                console.log('Update successful, result payload:', result.payload);
                
                // Use the payload data directly since Redux state might not be updated yet
                const updatedData = result.payload;
                const newFormData = {
                    img: updatedData.img || "",
                    address: updatedData.address && typeof updatedData.address === 'object' ? 
                        `${updatedData.address.street || ''}${updatedData.address.city ? ', ' + updatedData.address.city : ''}${updatedData.address.country ? ', ' + updatedData.address.country : ''}` : 
                        (updatedData.address || ""),
                    phone: updatedData.phone || "",
                    businessName: updatedData.businessName || "",
                    businessDescription: updatedData.businessDescription || ""
                };
                
                console.log('VendorProfile: Updating form data after successful save:', newFormData);
                setFormData(newFormData);
                
                alert('Profile updated successfully!');
                setIsEditing(false);
            } else if (result.type.endsWith('/rejected')) {
                console.error('Update failed:', result.payload);
                alert('Failed to update profile: ' + result.payload);
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('An error occurred while updating the profile: ' + error.message);
        }
    };

    const handleCancel = () => {
        // Handle address properly for cancel - same logic as useEffect
        let addressValue = '';
        
        if (address && typeof address === 'object' && address !== null) {
            const parts = [
                address.street,
                address.district, 
                address.city,
                address.country
            ].filter(part => part && part.trim() !== '');
            addressValue = parts.join(', ');
        } else if (typeof address === 'string' && address !== '[object Object]') {
            addressValue = address;
        }
        
        setFormData({
            img: img || "",
            imgFile: null,
            address: addressValue,
            phone: phone || "",
            businessName: businessName || "",
            businessDescription: businessDescription || ""
        });
        setIsEditing(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size must be less than 5MB');
                return;
            }
            
            // Store the file for upload
            setFormData(prev => ({
                ...prev,
                imgFile: file,
                img: URL.createObjectURL(file) // For preview
            }));
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearSeller());
        dispatch(resetAll());
    };

    // Show loading state
    if (sellerStatus === "loading") {
        return (
            <div className="container mx-auto py-6 px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading seller information...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Show error state
    if (sellerStatus === "failed") {
        return (
            <div className="container mx-auto py-6 px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center">
                        <div className="text-red-600 mb-4">
                            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            <p className="text-lg font-semibold">Failed to load profile</p>
                            <p className="text-sm">Please try refreshing the page</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-6 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Vendor Profile</h1>
                    <p className="text-gray-600">Manage your seller account information</p>
                    <p className="text-sm text-gray-500 mt-2">Status: {sellerStatus}</p>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-8 text-white">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <img
                                    src={formData.img || img || "profile.jpg"}
                                    alt="Profile"
                                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                                />
                                {isEditing && (
                                    <label
                                        htmlFor="file-upload"
                                        className="absolute -bottom-2 -right-2 bg-white text-blue-600 rounded-full p-2 cursor-pointer shadow-md hover:bg-gray-50 transition-colors"
                                        title="Change Photo"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </label>
                                )}
                                <input
                                    id="file-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-semibold">{username || "Vendor"}</h2>
                                <p className="text-blue-100">{businessName || "Business Name"}</p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Information */}
                    <div className="p-6 space-y-6">
                        {/* Username */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="text-sm font-medium text-gray-700 md:col-span-1">Username</label>
                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    value={username || ""}
                                    disabled
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600"
                                />
                            </div>
                        </div>

                        {/* Business Name */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="text-sm font-medium text-gray-700 md:col-span-1">Business Name</label>
                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    name="businessName"
                                    value={formData.businessName || ""}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={`w-full px-3 py-2 border rounded-md ${
                                        isEditing 
                                            ? "border-gray-300 text-gray-900 bg-white" 
                                            : "border-gray-300 text-gray-600 bg-gray-50"
                                    }`}
                                />
                            </div>
                        </div>

                        {/* Business Description */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="text-sm font-medium text-gray-700 md:col-span-1">Business Description</label>
                            <div className="md:col-span-2">
                                <textarea
                                    name="businessDescription"
                                    value={formData.businessDescription || ""}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    rows={3}
                                    className={`w-full px-3 py-2 border rounded-md resize-none ${
                                        isEditing 
                                            ? "border-gray-300 text-gray-900 bg-white" 
                                            : "border-gray-300 text-gray-600 bg-gray-50"
                                    }`}
                                    placeholder="Describe your business..."
                                />
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="text-sm font-medium text-gray-700 md:col-span-1">Phone</label>
                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone || ""}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={`w-full px-3 py-2 border rounded-md ${
                                        isEditing 
                                            ? "border-gray-300 text-gray-900 bg-white" 
                                            : "border-gray-300 text-gray-600 bg-gray-50"
                                    }`}
                                />
                            </div>
                        </div>

                        {/* Address */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="text-sm font-medium text-gray-700 md:col-span-1">Address</label>
                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address || ""}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={`w-full px-3 py-2 border rounded-md ${
                                        isEditing 
                                            ? "border-gray-300 text-gray-900 bg-white" 
                                            : "border-gray-300 text-gray-600 bg-gray-50"
                                    }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                        <div className="flex justify-between">
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => navigate('/seller/profile/update-password')}
                                    className="px-4 py-2 bg-yellow-600 text-white font-medium rounded-md hover:bg-yellow-700 transition-colors"
                                >
                                    Change Password
                                </button>
                            </div>
                            <div className="flex space-x-3">
                                {!isEditing ? (
                                    <>
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
                                        >
                                            Edit Profile
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="px-4 py-2 text-gray-700 font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={handleCancel}
                                            className="px-4 py-2 text-gray-700 font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSave}
                                            disabled={sellerStatus === "loading"}
                                            className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
                                        >
                                            {sellerStatus === "loading" ? "Saving..." : "Save Changes"}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default VendorProfile;