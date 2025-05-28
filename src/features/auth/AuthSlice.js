// features/auth/authSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import LoginService from "./login/LoginService";
import { setToken } from "../../app/Api.js";

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (form, { rejectWithValue }) => {
        try {
            const response = await LoginService(form);
            const { user, token } = response;
            setToken(token);
            return user;

        } catch (error) {
            return rejectWithValue(error.message || "فشل تسجيل الدخول");
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,

        loading: false,
        error: null,
    },
    reducers: {
        logout: (state) => {
            state.user = null;

        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;

            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;

            });
    },
});


export const { logout } = authSlice.actions;
export default authSlice.reducer;
