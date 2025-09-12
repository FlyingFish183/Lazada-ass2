import { getShopStatistic, fetchSellerInfo, fetchSellerProducts, updateSellerInfo, addProduct, updateProduct, deleteProduct } from "./shopThunk.js";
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
                // Don't overwrite listingProducts here - let fetchSellerProducts handle it
                // state.listingProducts = action.payload.listingProducts;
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
                console.log('Redux: fetchSellerProducts.fulfilled with payload:', action.payload);
                // Map backend product format to frontend format
                const mappedProducts = action.payload.map(product => {
                    const mapped = {
                        ...product,
                        image: product.img && product.img.length > 0 ? product.img[0].url : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==',
                        stock: product.quantity || 0
                    };
                    console.log('Redux: Mapped product:', mapped);
                    return mapped;
                });
                state.listingProducts = mappedProducts;
                console.log('Redux: Final listingProducts:', state.listingProducts);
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
            })
            
            // Product Management
            .addCase(addProduct.pending, (state) => {
                state.sellerStatus = "loading";
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                console.log('Redux: addProduct fulfilled with payload:', action.payload);
                state.sellerStatus = "succeeded";
                // Add the new product to the listing
                const newProduct = {
                    id: action.payload._id || action.payload.id,
                    name: action.payload.name,
                    description: action.payload.description || '',
                    price: action.payload.price,
                    category: action.payload.category,
                    stock: action.payload.quantity || action.payload.stock || 0,
                    image: action.payload.img && action.payload.img.length > 0 ? action.payload.img[0].url : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==',
                    status: action.payload.status === 'ACTIVE' ? 'active' : 'inactive',
                    sales: 0,
                    rating: action.payload.rating || 0
                };
                state.listingProducts.push(newProduct);
            })
            .addCase(addProduct.rejected, (state, action) => {
                console.log('Redux: addProduct rejected with error:', action.payload);
                state.sellerStatus = "failed";
                state.error = action.payload;
            })
            
            .addCase(updateProduct.pending, (state) => {
                state.sellerStatus = "loading";
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                console.log('Redux: updateProduct fulfilled with payload:', action.payload);
                state.sellerStatus = "succeeded";
                // Update the product in the listing
                const updatedProduct = action.payload;
                const productIndex = state.listingProducts.findIndex(p => p.id === updatedProduct._id || p.id === updatedProduct.id);
                if (productIndex !== -1) {
                    state.listingProducts[productIndex] = {
                        ...state.listingProducts[productIndex],
                        name: updatedProduct.name,
                        description: updatedProduct.description || state.listingProducts[productIndex].description,
                        price: updatedProduct.price,
                        category: updatedProduct.category,
                        stock: updatedProduct.quantity || updatedProduct.stock || state.listingProducts[productIndex].stock,
                        image: updatedProduct.img && updatedProduct.img.length > 0 ? updatedProduct.img[0].url : state.listingProducts[productIndex].image,
                        status: updatedProduct.status === 'ACTIVE' ? 'active' : 'inactive',
                        rating: updatedProduct.rating || state.listingProducts[productIndex].rating
                    };
                }
            })
            .addCase(updateProduct.rejected, (state, action) => {
                console.log('Redux: updateProduct rejected with error:', action.payload);
                state.sellerStatus = "failed";
                state.error = action.payload;
            })
            
            .addCase(deleteProduct.pending, (state) => {
                state.sellerStatus = "loading";
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                console.log('Redux: deleteProduct fulfilled with payload:', action.payload);
                state.sellerStatus = "succeeded";
                // Remove the product from the listing
                const { productId } = action.payload;
                state.listingProducts = state.listingProducts.filter(p => p.id !== productId);
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                console.log('Redux: deleteProduct rejected with error:', action.payload);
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