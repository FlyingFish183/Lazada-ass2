// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Redux slice for order management
import { createSlice } from '@reduxjs/toolkit';
import { createOrderThunk, getCustomerOrdersThunk, getOrderByIdThunk } from './orderThunk.js';

const initialState = {
    orders: [],
    currentOrder: null,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    createOrderStatus: 'idle',
    createOrderError: null
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        clearOrderError: (state) => {
            state.error = null;
            state.createOrderError = null;
        },
        clearCurrentOrder: (state) => {
            state.currentOrder = null;
        },
        resetCreateOrderStatus: (state) => {
            state.createOrderStatus = 'idle';
            state.createOrderError = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Create Order
            .addCase(createOrderThunk.pending, (state) => {
                state.createOrderStatus = 'loading';
                state.createOrderError = null;
            })
            .addCase(createOrderThunk.fulfilled, (state, action) => {
                state.createOrderStatus = 'succeeded';
                state.currentOrder = action.payload;
                // Add the new order to the orders array
                state.orders.unshift(action.payload);
            })
            .addCase(createOrderThunk.rejected, (state, action) => {
                state.createOrderStatus = 'failed';
                state.createOrderError = action.payload;
            })
            
            // Get Customer Orders
            .addCase(getCustomerOrdersThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(getCustomerOrdersThunk.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.orders = action.payload;
            })
            .addCase(getCustomerOrdersThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            
            // Get Order By ID
            .addCase(getOrderByIdThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(getOrderByIdThunk.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.currentOrder = action.payload;
            })
            .addCase(getOrderByIdThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export const { clearOrderError, clearCurrentOrder, resetCreateOrderStatus } = orderSlice.actions;

// Selectors
export const selectOrders = (state) => state.order.orders;
export const selectCurrentOrder = (state) => state.order.currentOrder;
export const selectOrderStatus = (state) => state.order.status;
export const selectOrderError = (state) => state.order.error;
export const selectCreateOrderStatus = (state) => state.order.createOrderStatus;
export const selectCreateOrderError = (state) => state.order.createOrderError;

export { orderSlice };
export default orderSlice.reducer;
