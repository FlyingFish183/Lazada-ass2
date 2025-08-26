import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI } from "./authAPI";

// Async thunk for login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await loginAPI(credentials);
            return response; // { user, role, token }
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);
