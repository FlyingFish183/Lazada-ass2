// Thunk
import {createAsyncThunk} from "@reduxjs/toolkit";
import {fetchShopStatisticById} from "./shopStatictisAPI.js";



// Async thunk for fetching products (simulated using dummy data)
const getShopStatistic = createAsyncThunk(
    "shop/getShopStatistic",
    async (shopId, { rejectWithValue }) => {
        try {
            const response = await fetchShopStatisticById(shopId);
            return response; // ✅ return the shop object directly
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);


export default getShopStatistic