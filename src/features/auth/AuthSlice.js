// features/auth/authSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import LoginService from "./login/LoginService";
import { setToken } from "../../app/Api.js";

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (form, { rejectWithValue }) => {
        try {
            const response = await LoginService(form);
            const { token, name, username, role } = response;
            setToken(token);
            return { token, name, username, role };
        } catch (error) {
            return rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || "فشل تسجيل الدخول");
        }
    }
);

export const checkAuth = createAsyncThunk(
    "auth/checkAuth",
    async (_, thunkAPI) => {
        const token = localStorage.getItem("token");
        if (token) {
            setToken(token);
            return { token };
        } else {
            throw new Error("No token found");
        }
    }
);



const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: null,
        loading: true,
        username:"",
        name:"",
        role:"",
        error: null,
        isAuthenticated: false,
    },
    reducers: {
        logout: (state) => {
            state.token = null;
            state.loading = false;
            state.error = null;
            state.name = '';
            state.username = '';
            state.role = '';
            state.isAuthenticated = false;

            localStorage.removeItem("token");
            localStorage.removeItem("name");
            localStorage.removeItem("username");
            localStorage.removeItem("role");

            setToken(null);
        }

    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.token = null;
                state.name = '';
                state.username = '';
                state.role = '';
                state.isAuthenticated = false;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                const { token, name, username, role } = action.payload;

                state.loading = false;
                state.token = token;
                state.name = name;
                state.username = username;
                state.role = role;
                state.isAuthenticated = true;

                localStorage.setItem("token", token);
                localStorage.setItem("name", name);
                localStorage.setItem("username", username);
                localStorage.setItem("role", role);
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.token = null;
                state.name = '';
                state.username = '';
                state.role = '';
                state.error = action.payload;
                state.isAuthenticated = false;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.name = localStorage.getItem("name") || '';
                state.username = localStorage.getItem("username") || '';
                state.role = localStorage.getItem("role") || '';
                state.isAuthenticated = true;
                state.loading = false;
            })

            .addCase(checkAuth.rejected, (state) => {
                state.token = null;
                state.isAuthenticated = false;
                state.loading = false;
            });
    }

});


export const { logout } = authSlice.actions;
export default authSlice.reducer;
