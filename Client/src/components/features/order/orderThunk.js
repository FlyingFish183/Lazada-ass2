// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Redux thunks for order operations
import { createAsyncThunk } from '@reduxjs/toolkit';
import { createOrderAPI, getCustomerOrdersAPI, getOrderByIdAPI, updateOrderStatusAPI } from './orderAPI.js';

// Create order thunk
export const createOrderThunk = createAsyncThunk(
    'order/createOrder',
    async (orderData, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            let token = auth.token;
            
            // If token is not in Redux state, try to get it from localStorage
            if (!token) {
                token = localStorage.getItem('authToken');
                if (!token) {
                    return rejectWithValue("No authentication token found");
                }
            }
            
            console.log('Thunk: createOrder called with:', orderData);
            
            const response = await createOrderAPI(orderData, token);
            return response;
        } catch (err) {
            console.error('Thunk: createOrder error:', err);
            return rejectWithValue(err.message || "Failed to create order");
        }
    }
);

// Get customer orders thunk
export const getCustomerOrdersThunk = createAsyncThunk(
    'order/getCustomerOrders',
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            let token = auth.token;
            
            // If token is not in Redux state, try to get it from localStorage
            if (!token) {
                token = localStorage.getItem('authToken');
                if (!token) {
                    return rejectWithValue("No authentication token found");
                }
            }
            
            console.log('Thunk: getCustomerOrders called');
            
            const response = await getCustomerOrdersAPI(token);
            return response;
        } catch (err) {
            console.error('Thunk: getCustomerOrders error:', err);
            return rejectWithValue(err.message || "Failed to fetch orders");
        }
    }
);

// Get order by ID thunk
export const getOrderByIdThunk = createAsyncThunk(
    'order/getOrderById',
    async (orderId, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            let token = auth.token;
            
            // If token is not in Redux state, try to get it from localStorage
            if (!token) {
                token = localStorage.getItem('authToken');
                if (!token) {
                    return rejectWithValue("No authentication token found");
                }
            }
            
            console.log('Thunk: getOrderById called with:', orderId);
            
            const response = await getOrderByIdAPI(orderId, token);
            return response;
        } catch (err) {
            console.error('Thunk: getOrderById error:', err);
            return rejectWithValue(err.message || "Failed to fetch order");
        }
    }
);

// Update order status thunk
export const updateOrderStatusThunk = createAsyncThunk(
    'order/updateOrderStatus',
    async ({ orderId, status }, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            let token = auth.token;
            
            // If token is not in Redux state, try to get it from localStorage
            if (!token) {
                token = localStorage.getItem('authToken');
                if (!token) {
                    return rejectWithValue("No authentication token found");
                }
            }
            
            console.log('Thunk: updateOrderStatus called with:', { orderId, status });
            
            const response = await updateOrderStatusAPI(orderId, status, token);
            return response;
        } catch (err) {
            console.error('Thunk: updateOrderStatus error:', err);
            return rejectWithValue(err.message || "Failed to update order status");
        }
    }
);
