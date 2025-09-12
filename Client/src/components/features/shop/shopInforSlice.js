import { getShopStatistic, fetchSellerInfo, fetchSellerProducts, updateSellerInfo } from "./shopThunk.js";
import { createSlice, createSelector } from "@reduxjs/toolkit";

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
    businessDescription: null,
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
                state.businessDescription = action.payload.businessDescription;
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
            .addCase(updateSellerInfo.pending, (state) => {
                state.sellerStatus = "loading";
            })
            .addCase(updateSellerInfo.fulfilled, (state, action) => {
                const updatedInfo = action.payload;
                console.log('Redux: updateSellerInfo fulfilled with payload:', updatedInfo);
                console.log('Redux: Current state before update:', {
                    img: state.img,
                    phone: state.phone,
                    businessDescription: state.businessDescription,
                    address: state.address
                });
                
                // Update individual fields
                if (updatedInfo.img !== undefined) {
                    console.log('Redux: Updating img from', state.img, 'to', updatedInfo.img);
                    state.img = updatedInfo.img;
                }
                if (updatedInfo.phone !== undefined) {
                    console.log('Redux: Updating phone from', state.phone, 'to', updatedInfo.phone);
                    state.phone = updatedInfo.phone;
                }
                if (updatedInfo.businessDescription !== undefined) {
                    console.log('Redux: Updating businessDescription from', state.businessDescription, 'to', updatedInfo.businessDescription);
                    state.businessDescription = updatedInfo.businessDescription;
                }
                
                // Handle address as object
                if (updatedInfo.address !== undefined) {
                    console.log('Redux: Updating address from', state.address, 'to', updatedInfo.address);
                    state.address = updatedInfo.address;
                }
                
                // Set status to succeeded
                state.sellerStatus = "succeeded";
                
                console.log('Redux: Final state after seller info update:', {
                    img: state.img,
                    phone: state.phone,
                    businessDescription: state.businessDescription,
                    address: state.address,
                    sellerStatus: state.sellerStatus
                });
            })
            .addCase(updateSellerInfo.rejected, (state, action) => {
                console.log('Redux: updateSellerInfo rejected with error:', action.payload);
                state.sellerStatus = "failed";
                state.error = action.payload;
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

// Base selectors
const selectUsername = (state) => state.shop.username;
const selectImg = (state) => state.shop.img;
const selectAddress = (state) => state.shop.address;
const selectPhone = (state) => state.shop.phone;
const selectBusinessName = (state) => state.shop.businessName;
const selectTotalSales = (state) => state.shop.totalSales;
const selectJoinedDate = (state) => state.shop.joinedDate;
const selectIsVerified = (state) => state.shop.isVerified;

// Memoized selector to prevent unnecessary re-renders
export const selectSellerInfo = createSelector(
    [selectUsername, selectImg, selectAddress, selectPhone, selectBusinessName, selectTotalSales, selectJoinedDate, selectIsVerified],
    (username, img, address, phone, businessName, totalSales, joinedDate, isVerified) => ({
        username,
        img,
        address,
        phone,
        businessName,
        totalSales,
        joinedDate,
        isVerified,
    })
);

export const selectSellerProducts = (state) => state.shop.listingProducts;
export const selectSellerStatus = (state) => state.shop.sellerStatus;