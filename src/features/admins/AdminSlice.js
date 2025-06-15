import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createAdmin, getAdmins, editAdmin, deleteAdmin } from './AdminService';

export const addAdmin = createAsyncThunk('admins/add', async (data, thunkAPI) => {
    try {
        return await createAdmin(data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشلت عملية إضافة مشرف جديد");
    }
});

export const getAllAdmins = createAsyncThunk('admins/get', async (_, thunkAPI) => {
    try {
        return await getAdmins();
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشلت عملية عرض المشرفين");
    }
});

export const updateAdmin = createAsyncThunk('admins/edit', async ({ id, data }, thunkAPI) => {
    try {
        return await editAdmin(id, data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشلت عملية تعديل المشرف");
    }
});

export const removeAdmin = createAsyncThunk('admins/delete', async (id, thunkAPI) => {
    try {
        await deleteAdmin(id);
        return id;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشلت عملية حذف المشرف");
    }
});

const adminsSlice = createSlice({
    name: "admins",
    initialState: {
        admins: [],
        errors: null,
        loading: false,
        success: false,
    },
    reducers: {},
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

            // Edit Admin
            .addCase(updateAdmin.pending, (state) => {
                state.loading = true;
                state.errors = null;
                state.success = false;
            })
            .addCase(updateAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                const index = state.admins.findIndex(a => a.id === action.payload.id);
                if (index !== -1) state.admins[index] = action.payload;
            })
            .addCase(updateAdmin.rejected, (state, action) => {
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
            })
            .addCase(removeAdmin.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
                state.success = false;
            });
    }
});

export default adminsSlice.reducer;
