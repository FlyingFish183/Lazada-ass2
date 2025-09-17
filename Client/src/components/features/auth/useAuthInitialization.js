// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initializeAuth } from './authSlice';
import { validateToken } from './authThunk';
import { fetchRoleSpecificData } from './authUtils';

/**
 * Custom hook to initialize authentication state on app startup
 * This should be called once in the main App component
 */
export const useAuthInitialization = () => {
    const dispatch = useDispatch();
    const { isAuthenticated, token, user, status, hasLoggedOut } = useSelector((state) => state.auth);

    useEffect(() => {
        // Initialize auth state from localStorage
        dispatch(initializeAuth());
    }, [dispatch]);

    useEffect(() => {
        // If we have a token and haven't logged out, validate it with the server to get fresh user data
        if (token && status === 'idle' && !hasLoggedOut) {
            console.log('Validating stored token with server...', { token: token.substring(0, 20) + '...', user, isAuthenticated, hasLoggedOut });
            dispatch(validateToken());
        }
    }, [dispatch, token, status, user, isAuthenticated, hasLoggedOut]);

    useEffect(() => {
        // If user is authenticated and has a role, fetch role-specific data
        if (isAuthenticated && token && user?.role && status === 'succeeded') {
            console.log('Fetching role-specific data for:', user.role);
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
