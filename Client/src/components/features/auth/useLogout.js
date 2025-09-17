// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from './authThunk';

/**
 * Custom hook for handling user logout
 * Provides a logout function that clears all user data and redirects
 */
export const useLogout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logout = useCallback(async () => {
        try {
            // Dispatch logout thunk which will clear all role-specific data
            await dispatch(logoutUser()).unwrap();
            // Redirect to home page after successful logout
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
            // Even if logout fails, redirect to home for security
            navigate('/');
        }
    }, [dispatch, navigate]);
    return { logout };
};
