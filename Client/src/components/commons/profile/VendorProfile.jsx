// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useState } from "react";

const VendorProfile = () => {
    const [profileImage, setProfileImage] = useState(null);
    const [username] = useState("vendor123"); // Placeholder
    const [businessName] = useState("SuperShop"); // Placeholder
    const [businessAddress] = useState("456 Market Street"); // Placeholder

    const handleImageChange = (e) => {
        setProfileImage(URL.createObjectURL(e.target.files[0]));
        // TODO: Upload image to backend
    };

    const handleLogout = () => {
        // TODO: Call logout route
        console.log("Logging out...");
    };

    return (
        <div className="container mx-auto py-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-4 text-center">
                My Account (Vendor)
            </h2>

            <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-md shadow-sm p-4 sm:p-6">
                
                {/* Profile Image */}
                <div className="flex flex-col items-center mb-4">
                    <img
                        src={profileImage || "profile.jpg"}
                        alt="Profile"
                        className="w-24 h-24 rounded-full mb-3 object-cover"
                    />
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
                </div>

                {/* Username */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Username
                    </label>
                    <input
                        type="text"
                        value={username}
                        disabled
                        className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed"
                    />
                </div>

                {/* Business Name */}
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Business Name
                    </label>
                    <input
                        type="text"
                        value={businessName}
                        disabled
                        className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed"
                    />
                </div>

                {/* Business Address */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Business Address
                    </label>
                    <input
                        type="text"
                        value={businessAddress}
                        disabled
                        className="w-full border border-gray-300 rounded-md p-2 text-gray-600 bg-gray-50 cursor-not-allowed"
                    />
                </div>

                {/* Buttons */}
                <div className="flex justify-center gap-3">
                    <button
                        onClick={handleLogout}
                        className="px-6 py-2 text-gray-700 font-semibold rounded-md shadow-sm border border-transparent hover:scale-102 hover:bg-gray-200 hover:shadow-md transition-all duration-200"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VendorProfile;