// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createSlice } from "@reduxjs/toolkit";
import { loginUser, logoutUser, validateToken } from "./authThunk";
import { getStoredToken, getStoredUserData, storeUserData } from "./authAPI";

// Initialize state from localStorage
const storedData = getStoredUserData();
const initialState = {
    user: storedData.user,
    role: storedData.role,
    userId: storedData.userId,
    token: storedData.token,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    isAuthenticated: !!(storedData.token && storedData.user), // Check if user is authenticated
    hasLoggedOut: false, // Flag to prevent token validation after logout
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // Simple logout reducer (use logoutUser thunk for complete logout)
        resetAuthState: (state) => {
            state.user = null;
            state.role = null;
            state.userId = null;
            state.token = null;
            state.status = "idle";
            state.error = null;
            state.isAuthenticated = false;
            state.hasLoggedOut = true;
        },
        
        // Legacy logout reducer for backward compatibility
        logout: (state) => {
            state.user = null;
            state.role = null;
            state.userId = null;
            state.token = null;
            state.status = "idle";
            state.error = null;
            state.isAuthenticated = false;
            state.hasLoggedOut = true;
        },
        
        // Action to initialize auth state from localStorage on app start
        initializeAuth: (state) => {
            const storedData = getStoredUserData();
            if (storedData.token && storedData.user) {
                state.user = storedData.user;
                state.role = storedData.role;
                state.userId = storedData.userId;
                state.token = storedData.token;
                state.isAuthenticated = true;
                state.hasLoggedOut = false; // Reset logout flag on initialization
            }
        },
        
        // Clear error
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.status = "loading";
                state.error = null; // reset error when new request
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                console.log('Auth slice - login fulfilled payload:', action.payload);
                state.status = "succeeded";
                state.user = action.payload.user;
                state.role = action.payload.user?.role || action.payload.role;
                state.token = action.payload.token;
                state.userId = action.payload.userId;
                state.error = null;
                state.isAuthenticated = true;
                
                // Store complete user data in localStorage
                storeUserData({
                    user: state.user,
                    role: state.role,
                    userId: state.userId,
                    token: state.token
                });
                
                console.log('Auth slice - updated state:', { 
                    user: state.user, 
                    role: state.role, 
                    token: state.token,
                    userId: state.userId,
                    isAuthenticated: state.isAuthenticated 
                });
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload || action.error?.message || "Login failed";
                state.isAuthenticated = false;
            })
            .addCase(validateToken.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(validateToken.fulfilled, (state, action) => {
                console.log('Auth slice - token validation fulfilled:', action.payload);
                state.status = "succeeded";
                
                // The server returns user data directly, not nested in a 'user' property
                const userData = action.payload;
                state.user = userData;
                state.role = userData.role;
                state.userId = userData._id || userData.id;
                state.token = userData.token;
                state.error = null;
                state.isAuthenticated = true;
                
                // Update stored data with fresh info from server
                storeUserData({
                    user: state.user,
                    role: state.role,
                    userId: state.userId,
                    token: state.token
                });
            })
            .addCase(validateToken.rejected, (state, action) => {
                console.log('Auth slice - token validation rejected:', action.payload);
                state.status = "failed";
                state.user = null;
                state.role = null;
                state.userId = null;
                state.token = null;
                state.error = action.payload;
                state.isAuthenticated = false;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.role = null;
                state.userId = null;
                state.token = null;
                state.status = "idle";
                state.error = null;
                state.isAuthenticated = false;
                state.hasLoggedOut = true; // Set logout flag to prevent token validation
            });
    },
});

export const { resetAuthState, initializeAuth, clearError, logout } = authSlice.actions;
export default authSlice.reducer;
