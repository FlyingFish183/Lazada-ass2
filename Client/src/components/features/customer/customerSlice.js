import { createSlice } from "@reduxjs/toolkit";
import { fetchCustomerInfo, updateCustomerInfo } from "./customerThunk";

const initialState = {
    username: null,
    password: null,   // only for dummy, usually don’t store this
    img: null,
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

        // Add a product to cart
        addProductToCart: (state, action) => {
            const { productId, quantity = 1, color = null } = action.payload;
            // Treat same product with different color as separate cart lines
            const existing = state.shoppingCart.find((p) => p.productId === productId && (p.color ?? null) === (color ?? null));
            if (existing) {
                existing.quantity += quantity;
                // Update selected attribute if provided
                if (color !== null) existing.color = color;
            } else {
                state.shoppingCart.push({ productId, quantity, color });
            }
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
                state.img = action.payload.img;
                state.phone = action.payload.phone;
                state.address = action.payload.address;
                // Ensure only productId, quantity, and color are stored
                state.shoppingCart = action.payload.shoppingCart.map(p => ({
                    productId: p.id,
                    quantity: p.quantity || 1,
                    color: p.color ?? null
                }));
                state.shoppingHistory = action.payload.shoppingHistory;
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
                state.username = action.payload.username;
                state.password = action.payload.password;
                state.img = action.payload.img;
                state.phone = action.payload.phone;
                state.address = action.payload.address;
                state.shoppingCart = action.payload.shoppingCart.map(p => ({
                    productId: p.id,
                    quantity: p.quantity || 1,
                    color: p.color ?? null
                }));
                state.shoppingHistory = action.payload.shoppingHistory;
            })
            .addCase(updateCustomerInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            });
    },
});

export const {
    clearCustomer,
    addProductToCart,
    removeProductFromCart,
    updateProductQuantity,
} = customerSlice.actions;

export default customerSlice.reducer;
