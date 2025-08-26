import { getShopStatistic, fetchSellerInfo, fetchSellerProducts, updateSellerInfo } from "./shopThunk.js";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // Shop statistics (public view)
    shop: null,
    shopStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    
    // Seller information (seller dashboard)
    username: null,
    password: null,   // only for dummy, usually don't store this
    img: null,
    address: null,
    phone: null,
    businessName: null,
    listingProducts: [],
    totalSales: 0,
    joinedDate: null,
    isVerified: false,
    sellerStatus: "idle",
    
    error: null,
};

export const shopSlice = createSlice({
    name: "shop",
    initialState,
    reducers: {
        // Clear all seller info
        clearSeller: () => initialState,
        
        // Update product in listing
        updateProductInListing: (state, action) => {
            const { productId, updatedProduct } = action.payload;
            const productIndex = state.listingProducts.findIndex(p => p.id === productId);
            if (productIndex !== -1) {
                state.listingProducts[productIndex] = { ...state.listingProducts[productIndex], ...updatedProduct };
            }
        },
        
        // Add new product to listing
        addProductToListing: (state, action) => {
            const newProduct = action.payload;
            state.listingProducts.push(newProduct);
        },
        
        // Remove product from listing
        removeProductFromListing: (state, action) => {
            const { productId } = action.payload;
            state.listingProducts = state.listingProducts.filter(p => p.id !== productId);
        },
    },
    extraReducers: (builder) => {
        builder
            // Shop statistics
            .addCase(getShopStatistic.pending, (state) => {
                state.shopStatus = "loading";
            })
            .addCase(getShopStatistic.fulfilled, (state, action) => {
                state.shopStatus = "succeeded";
                state.shop = action.payload;
            })
            .addCase(getShopStatistic.rejected, (state, action) => {
                state.shopStatus = "failed";
                state.error = action.payload;
            })
            
            // Seller information
            .addCase(fetchSellerInfo.pending, (state) => {
                state.sellerStatus = "loading";
            })
            .addCase(fetchSellerInfo.fulfilled, (state, action) => {
                state.sellerStatus = "succeeded";
                state.username = action.payload.username;
                state.password = action.payload.password;
                state.img = action.payload.img;
                state.address = action.payload.address;
                state.phone = action.payload.phone;
                state.businessName = action.payload.businessName;
                state.listingProducts = action.payload.listingProducts;
                state.totalSales = action.payload.totalSales;
                state.joinedDate = action.payload.joinedDate;
                state.isVerified = action.payload.isVerified;
            })
            .addCase(fetchSellerInfo.rejected, (state, action) => {
                state.sellerStatus = "failed";
                state.error = action.payload;
            })
            
            // Seller products
            .addCase(fetchSellerProducts.fulfilled, (state, action) => {
                state.listingProducts = action.payload;
            })
            
            // Update seller info
            .addCase(updateSellerInfo.fulfilled, (state, action) => {
                const updatedInfo = action.payload;
                Object.keys(updatedInfo).forEach(key => {
                    if (key in state) {
                        state[key] = updatedInfo[key];
                    }
                });
            });
    },
});

export const {
    clearSeller,
    updateProductInListing,
    addProductToListing,
    removeProductFromListing,
} = shopSlice.actions;

export default shopSlice.reducer;

// Selectors
export const selectShopInfo = (state) => state.shop.shop;
export const selectShopStatus = (state) => state.shop.shopStatus;
export const selectSellerInfo = (state) => ({
    username: state.shop.username,
    img: state.shop.img,
    address: state.shop.address,
    phone: state.shop.phone,
    businessName: state.shop.businessName,
    totalSales: state.shop.totalSales,
    joinedDate: state.shop.joinedDate,
    isVerified: state.shop.isVerified,
});
export const selectSellerProducts = (state) => state.shop.listingProducts;
export const selectSellerStatus = (state) => state.shop.sellerStatus;