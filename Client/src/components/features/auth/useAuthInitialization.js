import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initializeAuth } from './authSlice';
import { fetchRoleSpecificData } from './authUtils';

/**
 * Custom hook to initialize authentication state on app startup
 * This should be called once in the main App component
 */
export const useAuthInitialization = () => {
    const dispatch = useDispatch();
    const { isAuthenticated, token, user, status } = useSelector((state) => state.auth);

    useEffect(() => {
        // Initialize auth state from localStorage
        dispatch(initializeAuth());
    }, [dispatch]);

    useEffect(() => {
        // If user is authenticated and has a role, fetch role-specific data
        if (isAuthenticated && token && user?.role && status !== 'loading') {
            fetchRoleSpecificData(dispatch, user.role);
        }
    }, [dispatch, isAuthenticated, token, user?.role, status]);

    return {
        isAuthenticated,
        user,
        role: user?.role,
        isLoading: status === 'loading'
    };
};
