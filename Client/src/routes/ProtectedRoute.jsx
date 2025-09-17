// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

 const ProtectedRoute = ({ allowedRole, children }) => {
    const { token, role } = useSelector((state) => state.auth);

    // If not logged in → redirect to home
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // If logged in but role doesn’t match → redirect to home
    if (allowedRole && role !== allowedRole) {
        return <Navigate to="/" replace />;
    }

    // Otherwise, render the protected content
    return children;
};


export default ProtectedRoute