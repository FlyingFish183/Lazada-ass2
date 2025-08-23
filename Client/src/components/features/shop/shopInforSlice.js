import getShopStatistic from "./shopThunk.js";
import {createSlice} from "@reduxjs/toolkit";

export const shopSlice = createSlice({
    name: "shop",
    initialState: {
        shop: null,
        status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getShopStatistic.pending, (state) => {
                state.status = "loading";
            })
            .addCase(getShopStatistic.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.shop = action.payload;
            })
            .addCase(getShopStatistic.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            });
    },
});

export default shopSlice.reducer;
export const selectShopInfo = (state) => state.shop.shop;
export const selectShopStatus = (state) => state.shop.status;