import { createSlice } from "@reduxjs/toolkit";
import { loginUser, logoutUser } from "./authThunk";
import { getStoredToken } from "./authAPI";

const initialState = {
    user: null,
    role: null,   // "customer" | "seller" | "shipper"
    userId: null, // User ID for role-specific API calls
    token: getStoredToken(), // Initialize with stored token
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    isAuthenticated: !!getStoredToken(), // Check if user is authenticated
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
        },
        
        // Action to initialize auth state from localStorage on app start
        initializeAuth: (state) => {
            const token = getStoredToken();
            if (token) {
                state.token = token;
                state.isAuthenticated = true;
                try {
                    const savedRole = localStorage.getItem('authRole');
                    const savedUserId = localStorage.getItem('authUserId');
                    if (savedRole) state.role = savedRole;
                    if (savedUserId) state.userId = savedUserId;
                } catch {}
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
                // Persist essentials for reload
                try {
                    if (state.role) localStorage.setItem('authRole', state.role);
                    if (state.userId) localStorage.setItem('authUserId', String(state.userId));
                } catch {}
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
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.role = null;
                state.userId = null;
                state.token = null;
                state.status = "idle";
                state.error = null;
                state.isAuthenticated = false;
            });
    },
});

export const { resetAuthState, initializeAuth, clearError, logout } = authSlice.actions;
export default authSlice.reducer;
