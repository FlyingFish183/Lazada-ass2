import { createSlice } from "@reduxjs/toolkit";
import { fetchShipperInfo, fetchCurrentOrders, updateOrderStatus, updateShipperInfo } from "./shipperThunk.js";

// Reducer state
const initialState = {
    username: null,
    password: null,   // only for dummy, usually don't store this
    img: null,
    address: null,
    phone: null,
    shippingHub: null,
    historyOrderList: [],  // Orders that have been completed/delivered
    currentResponsibleOrderList: [],  // Orders currently being handled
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
                state.img = action.payload.img;
                state.phone = action.payload.phone;
                state.address = action.payload.address;
                state.shippingHub = action.payload.shippingHub;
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
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                const { orderId, status } = action.payload;
                const order = state.currentResponsibleOrderList.find(order => order.id === orderId);
                if (order) {
                    order.status = status;
                    order.updatedAt = new Date().toISOString();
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
