import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {createAdmin, getAdmins, deleteAdmin, editAdminRole, getOneAdmin} from './AdminService';

export const addAdmin = createAsyncThunk('admins/add', async (data, thunkAPI) => {
    try {
        return await createAdmin(data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشلت عملية إضافة مشرف جديد");
    }
});

export const getAllAdmins = createAsyncThunk('admins/get', async (_, thunkAPI) => {
    try {
        return await getAdmins();
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشلت عملية عرض المشرفين");
    }
});

export const fetchOneAdmin = createAsyncThunk('admins/one', async(id, thunkAPI) => {
    try {
        return await getOneAdmin(id);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشلت عملية عرض مشرف ");
    }
})

export const updateAdminRole = createAsyncThunk('admins/edit', async ({ id, data }, thunkAPI) => {
    try {
        return await editAdminRole(id, data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشلت عملية تعديل دور المشرف");
    }
});

export const removeAdmin = createAsyncThunk('admins/delete', async (id, thunkAPI) => {
    try {
        await deleteAdmin(id);
        return id;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشلت عملية حذف المشرف");
    }
});

const adminsSlice = createSlice({
    name: "admins",
    initialState: {
        admins: [],
        currentAdmin: null,
        errors: null,
        loading: false,
        success: false,
        fetchOneAdmin: {
            loading: false,
            error: null,
            success: false
        }
    },
    reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.errors = null;
            state.fetchOneAdmin.success = false;
            state.fetchOneAdmin.error = null;
        },
        resetCurrentAdmin: (state) => {
            state.currentAdmin = null;
            state.fetchOneAdmin.loading = false;
            state.fetchOneAdmin.error = null;
            state.fetchOneAdmin.success = false;
        },
        clearFetchOneAdminError: (state) => {
            state.fetchOneAdmin.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Add Admin
            .addCase(addAdmin.pending, (state) => {
                state.loading = true;
                state.errors = null;
                state.success = false;
            })
            .addCase(addAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.admins.push(action.payload);
                state.success = true;
            })
            .addCase(addAdmin.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
                state.success = false;
            })

            // Get Admins
            .addCase(getAllAdmins.pending, (state) => {
                state.loading = true;
                state.errors = null;
            })
            .addCase(getAllAdmins.fulfilled, (state, action) => {
                state.loading = false;
                state.admins = action.payload;
            })
            .addCase(getAllAdmins.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
            })

            // Get One Admin - fetchOneAdmin
            .addCase(fetchOneAdmin.pending, (state) => {
                state.fetchOneAdmin.loading = true;
                state.fetchOneAdmin.error = null;
                state.fetchOneAdmin.success = false;
                state.currentAdmin = null;
            })
            .addCase(fetchOneAdmin.fulfilled, (state, action) => {
                state.fetchOneAdmin.loading = false;
                state.fetchOneAdmin.success = true;
                state.currentAdmin = action.payload;
            })
            .addCase(fetchOneAdmin.rejected, (state, action) => {
                state.fetchOneAdmin.loading = false;
                state.fetchOneAdmin.error = action.payload;
                state.fetchOneAdmin.success = false;
                state.currentAdmin = null;
            })

            // Edit Admin role
            .addCase(updateAdminRole.pending, (state) => {
                state.loading = true;
                state.errors = null;
                state.success = false;
            })
            .addCase(updateAdminRole.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                const index = state.admins.findIndex(a => a.id === action.payload.id);
                if (index !== -1) state.admins[index] = action.payload;


                if (state.currentAdmin && state.currentAdmin.id === action.payload.id) {
                    state.currentAdmin = action.payload;
                }
            })
            .addCase(updateAdminRole.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
                state.success = false;
            })

            // Delete Admin
            .addCase(removeAdmin.pending, (state) => {
                state.loading = true;
                state.errors = null;
                state.success = false;
            })
            .addCase(removeAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.admins = state.admins.filter(admin => admin.id !== action.payload);

                if (state.currentAdmin && state.currentAdmin.id === action.payload) {
                    state.currentAdmin = null;
                }
            })
            .addCase(removeAdmin.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
                state.success = false;
            });
    }
});

export const { resetStatus, resetCurrentAdmin, clearFetchOneAdminError } = adminsSlice.actions;
export default adminsSlice.reducer;
