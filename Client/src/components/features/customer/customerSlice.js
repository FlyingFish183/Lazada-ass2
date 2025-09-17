// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createSlice } from "@reduxjs/toolkit";
import { fetchCustomerInfo, updateCustomerInfo, updateCustomerPassword, addProductToCart, updateCartQuantity, removeCartItem } from "./customerThunk";

const initialState = {
    username: null,
    password: null,   // only for dummy, usually don't store this
    img: null,
    email: null,
    address: null,
    phone: null,
    // Cart stores productId, quantity, and optional selected attributes (e.g., color)
    shoppingCart: [],
    shoppingHistory: [],
    status: "idle",
    error: null,
};

export const customerSlice = createSlice({
    name: "customer",
    initialState,
    reducers: {
        // Clear all customer info
        clearCustomer: () => initialState,

        // Set shopping cart data
        setShoppingCart: (state, action) => {
            state.shoppingCart = action.payload;
        },


        // Remove a product from cart
        removeProductFromCart: (state, action) => {
            const payload = action.payload;
            // Support both legacy (productId) and new ({ productId, color }) payloads
            if (typeof payload === "object" && payload !== null) {
                const { productId, color = null } = payload;
                state.shoppingCart = state.shoppingCart.filter((p) => !(p.productId === productId && (p.color ?? null) === (color ?? null)));
            } else {
                const productId = payload;
                state.shoppingCart = state.shoppingCart.filter((p) => p.productId !== productId);
            }
        },

        // Update quantity of a product
        updateProductQuantity: (state, action) => {
            const { productId, quantity, color = null } = action.payload;
            const item = state.shoppingCart.find((p) => p.productId === productId && (p.color ?? null) === (color ?? null));
            if (item) item.quantity = quantity;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCustomerInfo.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchCustomerInfo.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.username = action.payload.username;
                state.password = action.payload.password;
                state.img = action.payload.image || action.payload.img;
                state.email = action.payload.email;
                state.phone = action.payload.phone;
                state.address = action.payload.address;
                // Initialize shopping cart and history if not present
                state.shoppingCart = action.payload.shoppingCart || [];
                state.shoppingHistory = action.payload.shoppingHistory || [];
            })
            .addCase(fetchCustomerInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            .addCase(updateCustomerInfo.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateCustomerInfo.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.error = null;
                // Update customer info from server response
                if (action.payload.user) {
                    const updatedUser = action.payload.user;
                    state.username = updatedUser.username || state.username;
                    state.img = updatedUser.image || updatedUser.img || state.img;
                    state.email = updatedUser.email || state.email;
                    state.phone = updatedUser.phone || state.phone;
                    state.address = updatedUser.address || state.address;
                }
            })
            .addCase(updateCustomerInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            .addCase(updateCustomerPassword.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateCustomerPassword.fulfilled, (state) => {
                state.status = "succeeded";
                state.error = null;
            })
            .addCase(updateCustomerPassword.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Add product to cart thunk cases
            .addCase(addProductToCart.pending, (state) => {
                state.status = "loading";
            })
            .addCase(addProductToCart.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.error = null;
                // Refresh cart data after adding item
                if (action.payload && action.payload.cart) {
                    state.shoppingCart = action.payload.cart;
                }
            })
            .addCase(addProductToCart.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Update cart quantity thunk cases
            .addCase(updateCartQuantity.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateCartQuantity.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.error = null;
                // Update cart item quantity in Redux state
                const { productId, quantity, color } = action.payload;
                const itemIndex = state.shoppingCart.findIndex(item => 
                    item.productId === productId && 
                    (color ? item.selectedColor === color : true)
                );
                if (itemIndex !== -1) {
                    state.shoppingCart[itemIndex].quantity = quantity;
                }
            })
            .addCase(updateCartQuantity.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            // Remove cart item thunk cases
            .addCase(removeCartItem.pending, (state) => {
                state.status = "loading";
            })
            .addCase(removeCartItem.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.error = null;
                // Remove cart item from Redux state
                const { productId, color } = action.payload;
                state.shoppingCart = state.shoppingCart.filter(item => 
                    !(item.productId === productId && 
                      (color ? item.selectedColor === color : true))
                );
            })
            .addCase(removeCartItem.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            });
    },
});

export const {
    clearCustomer,
    setShoppingCart,
    removeProductFromCart,
    updateProductQuantity,
} = customerSlice.actions;

export default customerSlice.reducer;
