// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from "react";
import {useSelector} from "react-redux";

const ProfilePage = () => {
    const { username, img, address } = useSelector((state) => state.customer);

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-xl font-semibold mb-4">My Profile</h1>
            <div className="bg-white rounded-lg shadow p-4 flex items-start gap-4">
                <img src={img || "https://ui-avatars.com/api/?background=random&name=User"} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
                <div className="space-y-1 text-sm text-gray-700">
                    <div><span className="font-medium">Username:</span> {username || "—"}</div>
                    <div><span className="font-medium">Address:</span> {address || "No address saved"}</div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

