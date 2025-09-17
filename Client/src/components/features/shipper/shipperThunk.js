// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Async Thunks --------------------
import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchShipperInfoAPI, 
    fetchOrderHistoryAPI, 
    fetchCurrentOrdersAPI,
    fetchAvailableOrdersAPI,
    updateOrderStatusAPI,
    acceptOrderAPI,
    updateShipperInfoAPI,
    updateShipperProfileAPI,
    updateShipperPasswordAPI
} from "./shipperAPI.js";

// Fetch shipper info
export const fetchShipperInfo = createAsyncThunk(
    "shipper/fetchShipperInfo",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchShipperInfoAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch shipper info");
        }
    }
);

// Fetch order history
export const fetchOrderHistory = createAsyncThunk(
    "shipper/fetchOrderHistory",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchOrderHistoryAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch order history info");
        }
    }
);

// Fetch current orders
export const fetchCurrentOrders = createAsyncThunk(
    "shipper/fetchCurrentOrders",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchCurrentOrdersAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch current orders");
        }
    }
);

// Update order status
export const updateOrderStatus = createAsyncThunk(
    "shipper/updateOrderStatus",
    async ({ orderId, status }, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await updateOrderStatusAPI(token, orderId, status);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update order status");
        }
    }
);

// Update shipper information
export const updateShipperInfo = createAsyncThunk(
    "shipper/updateShipperInfo",
    async (updatedInfo, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await updateShipperInfoAPI(token, updatedInfo);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update shipper info");
        }
    }
);

// Update shipper profile
export const updateShipperProfile = createAsyncThunk(
    "shipper/updateShipperProfile",
    async (updatedInfo, { rejectWithValue }) => {
        try {
            const data = await updateShipperProfileAPI(updatedInfo);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update shipper profile");
        }
    }
);

// Update shipper password
export const updateShipperPassword = createAsyncThunk(
    "shipper/updateShipperPassword",
    async (passwordData, { rejectWithValue }) => {
        try {
            const data = await updateShipperPasswordAPI(passwordData);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update password");
        }
    }
);

// Fetch available orders for a hub
export const fetchAvailableOrders = createAsyncThunk(
    "shipper/fetchAvailableOrders",
    async (hubId, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchAvailableOrdersAPI(token, hubId);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch available orders");
        }
    }
);

// Accept an order
export const acceptOrderThunk = createAsyncThunk(
    "shipper/acceptOrder",
    async (orderId, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await acceptOrderAPI(token, orderId);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to accept order");
        }
    }
);
