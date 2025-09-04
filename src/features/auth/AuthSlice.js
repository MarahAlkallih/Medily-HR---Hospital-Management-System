// features/auth/authSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import LoginService from "./login/LoginService";
import { setToken } from "../../app/Api.js";
import api from '../../app/Api.js'

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (form, { rejectWithValue }) => {
        try {
            const response = await LoginService(form);
            const { token, name, username, role , permissions} = response;
            setToken(token);
            return { token, name, username, role, permissions };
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


export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async ({ oldPassword, newPassword }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/change_password', {
                oldPassword,
                newPassword
            });
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || "فشل في تغيير كلمة المرور");
        }
    }
);


export const resetPassword = createAsyncThunk(
    "auth/resetPassword",
    async ({ username, newPassword }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/reset_password', {
                username,
                newPassword
            });
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || "فشل في إعادة تعيين كلمة المرور");
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: null,
        loading: true,
        username: "",
        name: "",
        role: "",
        error: null,
        permissions: [],
        isAuthenticated: false,
        passwordChange: {
            loading: false,
            error: null,
            success: false
        },
        passwordReset: {
            loading: false,
            error: null,
            success: false
        }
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
            state.passwordChange.loading = false;
            state.passwordChange.error = null;
            state.passwordChange.success = false;
            state.passwordReset.loading = false;
            state.passwordReset.error = null;
            state.passwordReset.success = false;

            localStorage.removeItem("token");
            localStorage.removeItem("name");
            localStorage.removeItem("username");
            localStorage.removeItem("role");

            setToken(null);
        },

        resetPasswordChangeState: (state) => {
            state.passwordChange.loading = false;
            state.passwordChange.error = null;
            state.passwordChange.success = false;
        },

        resetPasswordResetState: (state) => {
            state.passwordReset.loading = false;
            state.passwordReset.error = null;
            state.passwordReset.success = false;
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
                state.permissions=[];
                state.isAuthenticated = false;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                const { token, name, username, role, permissions } = action.payload;

                state.loading = false;
                state.token = token;
                state.name = name;
                state.username = username;
                state.role = role;
                state.isAuthenticated = true;
                state.permissions = [...permissions];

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
                state.permissions=[];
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
            })

            .addCase(changePassword.pending, (state) => {
                state.passwordChange.loading = true;
                state.passwordChange.error = null;
                state.passwordChange.success = false;
            })
            .addCase(changePassword.fulfilled, (state) => {
                state.passwordChange.loading = false;
                state.passwordChange.success = true;
                state.passwordChange.error = null;
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.passwordChange.loading = false;
                state.passwordChange.error = action.payload;
                state.passwordChange.success = false;
            })

            .addCase(resetPassword.pending, (state) => {
                state.passwordReset.loading = true;
                state.passwordReset.error = null;
                state.passwordReset.success = false;
            })
            .addCase(resetPassword.fulfilled, (state) => {
                state.passwordReset.loading = false;
                state.passwordReset.success = true;
                state.passwordReset.error = null;
            })
            .addCase(resetPassword.rejected, (state, action) => {
                state.passwordReset.loading = false;
                state.passwordReset.error = action.payload;
                state.passwordReset.success = false;
            });
    }
});

export const { logout, resetPasswordChangeState, resetPasswordResetState } = authSlice.actions;
export default authSlice.reducer;
