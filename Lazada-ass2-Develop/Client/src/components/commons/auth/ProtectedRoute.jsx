import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { selectIsAuthenticated, selectUserRole } from "../../features/auth/authSelector";

const ProtectedRoute = ({ children, allowedRoles = [], redirectTo = "/" }) => {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const userRole = useSelector(selectUserRole);

    // If not authenticated, redirect to home
    if (!isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }

    // If specific roles are required and user's role is not allowed
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        return <Navigate to={redirectTo} replace />;
    }

    // User is authenticated and has the required role
    return children;
};

export default ProtectedRoute;
