import { createSlice } from "@reduxjs/toolkit";
import { fetchShipperInfo, fetchCurrentOrders, fetchOrderHistory, fetchAvailableOrders, updateOrderStatus, acceptOrderThunk, updateShipperInfo, updateShipperProfile, updateShipperPassword } from "./shipperThunk.js";

// Reducer state
const initialState = {
    username: null,
    password: null,   // only for dummy, usually don't store this
    fullname: null,
    dateOfBirth: null,
    image: null,
    email: null,
    address: null,
    phone: null,
    hub: null,
    vehicleInfo: {
        vehicleType: null,
        licensePlate: null
    },
    isActive: true,
    orders: [],
    lastLogin: null,
    historyOrderList: [],  // Orders that have been completed/delivered
    currentResponsibleOrderList: [],  // Orders currently being handled
    availableOrdersList: [],  // Available orders for the shipper's hub
    status: "idle",
    error: null,
};

export const shipperSlice = createSlice({
    name: "shipper",
    initialState,
    reducers: {
        // Clear all shipper info
        clearShipper: () => initialState,

        // Update order status in current responsible list
        updateCurrentOrderStatus: (state, action) => {
            const { orderId, newStatus } = action.payload;
            const order = state.currentResponsibleOrderList.find(order => order.id === orderId);
            if (order) {
                order.status = newStatus;
                order.updatedAt = new Date().toISOString();
            }
        },

        // Move order from current to history when completed
        completeOrder: (state, action) => {
            const { orderId } = action.payload;
            const orderIndex = state.currentResponsibleOrderList.findIndex(order => order.id === orderId);
            if (orderIndex !== -1) {
                const completedOrder = state.currentResponsibleOrderList[orderIndex];
                completedOrder.status = "delivered";
                completedOrder.deliveredAt = new Date().toISOString();
                
                // Move to history
                state.historyOrderList.unshift(completedOrder);
                // Remove from current
                state.currentResponsibleOrderList.splice(orderIndex, 1);
            }
        },

        // Accept a new order
        acceptOrder: (state, action) => {
            const newOrder = action.payload;
            newOrder.status = "accepted";
            newOrder.acceptedAt = new Date().toISOString();
            state.currentResponsibleOrderList.push(newOrder);
        },
    },

    // Extra reducers
    extraReducers: (builder) => {
        builder
            .addCase(fetchShipperInfo.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchShipperInfo.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.username = action.payload.username;
                state.password = action.payload.password;
                state.fullname = action.payload.fullname;
                state.dateOfBirth = action.payload.dateOfBirth;
                state.image = action.payload.image;
                state.email = action.payload.email;
                state.address = action.payload.address;
                state.phone = action.payload.phone;
                state.hub = action.payload.hub;
                state.vehicleInfo = action.payload.vehicleInfo;
                state.isActive = action.payload.isActive;
                state.orders = action.payload.orders;
                state.lastLogin = action.payload.lastLogin;
                state.historyOrderList = action.payload.historyOrderList;
                state.currentResponsibleOrderList = action.payload.currentResponsibleOrderList;
            })
            .addCase(fetchShipperInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            .addCase(fetchCurrentOrders.fulfilled, (state, action) => {
                state.currentResponsibleOrderList = action.payload;
            })
            .addCase(fetchOrderHistory.fulfilled, (state, action) => {
                state.historyOrderList = action.payload;
            })
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                const { orderId, status } = action.payload;
                const order = state.currentResponsibleOrderList.find(order => 
                    (order._id || order.id) === orderId
                );
                if (order) {
                    order.status = status;
                    order.updatedAt = new Date().toISOString();
                    
                    // If order is delivered, remove it from current orders
                    // The order history will be fetched separately from the API
                    if (status === 'DELIVERED') {
                        state.currentResponsibleOrderList = state.currentResponsibleOrderList.filter(
                            o => (o._id || o.id) !== orderId
                        );
                    }
                }
            })
            .addCase(updateShipperInfo.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateShipperInfo.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.username = action.payload.username;
                state.password = action.payload.password;
                state.img = action.payload.img;
                state.address = action.payload.address;
                state.phone = action.payload.phone;
                state.shippingHub = action.payload.shippingHub;
                state.historyOrderList = action.payload.historyOrderList;
                state.currentResponsibleOrderList = action.payload.currentResponsibleOrderList;
            })
            .addCase(updateShipperInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Profile update cases
            .addCase(updateShipperProfile.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateShipperProfile.fulfilled, (state, action) => {
                state.status = "succeeded";
                // Update all profile fields
                Object.assign(state, action.payload);
            })
            .addCase(updateShipperProfile.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Password update cases
            .addCase(updateShipperPassword.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateShipperPassword.fulfilled, (state) => {
                state.status = "succeeded";
                // Password updated successfully - no state changes needed
            })
            .addCase(updateShipperPassword.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Available orders cases
            .addCase(fetchAvailableOrders.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchAvailableOrders.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.availableOrdersList = action.payload;
            })
            .addCase(fetchAvailableOrders.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Accept order cases
            .addCase(acceptOrderThunk.pending, (state) => {
                state.status = "loading";
            })
            .addCase(acceptOrderThunk.fulfilled, (state, action) => {
                state.status = "succeeded";
                // Remove the accepted order from available orders
                const acceptedOrderId = action.payload._id || action.payload.id;
                state.availableOrdersList = state.availableOrdersList.filter(
                    order => (order._id || order.id) !== acceptedOrderId
                );
                // Add to current responsible orders
                state.currentResponsibleOrderList.push(action.payload);
            })
            .addCase(acceptOrderThunk.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            });
    }
});

export const {
    clearShipper,
    updateCurrentOrderStatus,
    completeOrder,
    acceptOrder,
} = shipperSlice.actions;

export default shipperSlice.reducer;
