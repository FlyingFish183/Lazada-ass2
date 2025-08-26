// Async Thunks --------------------
import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchShipperInfoAPI, 
    fetchOrderHistoryAPI, 
    fetchCurrentOrdersAPI,
    updateOrderStatusAPI,
    updateShipperInfoAPI
} from "./shipperAPI.js";

// Fetch shipper info
export const fetchShipperInfo = createAsyncThunk(
    "shipper/fetchShipperInfo",
    async (token, { rejectWithValue }) => {
        try {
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
    async (token, { rejectWithValue }) => {
        try {
            const data = await fetchOrderHistoryAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue("Failed to fetch order history info");
        }
    }
);

// Fetch current orders
export const fetchCurrentOrders = createAsyncThunk(
    "shipper/fetchCurrentOrders",
    async (token, { rejectWithValue }) => {
        try {
            const data = await fetchCurrentOrdersAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue("Failed to fetch current orders");
        }
    }
);

// Update order status
export const updateOrderStatus = createAsyncThunk(
    "shipper/updateOrderStatus",
    async ({ token, orderId, status }, { rejectWithValue }) => {
        try {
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
    async ({ token, updatedInfo }, { rejectWithValue }) => {
        try {
            const data = await updateShipperInfoAPI(token, updatedInfo);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update shipper info");
        }
    }
);
