import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as roleService from './RoleServices.js';

// Get all roles
export const getRoles = createAsyncThunk('roles/fetch', async (_, thunkAPI) => {
    try {
        return await roleService.getAllRoles();
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "حدث خطأ");
    }
});

// Add new role
export const addRole = createAsyncThunk('roles/add', async (data, thunkAPI) => {
    try {
        return await roleService.createRole(data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل في إضافة الدور");
    }
});

// Edit role
export const editRole = createAsyncThunk('roles/edit', async ({ id, data }, thunkAPI) => {
    try {
        return await roleService.updateRole(id, data);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل في تعديل الدور");
    }
});

// Delete role
export const deleteRole = createAsyncThunk('roles/delete', async (id, thunkAPI) => {
    try {
        return await roleService.deleteRole(id);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل في حذف الدور");
    }
});

const rolesSlice = createSlice({
    name: 'roles',
    initialState: {
        roles: [],
        loading: false,
        error: null,
        success:false
    },
    reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        // Get roles
        builder
            .addCase(getRoles.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getRoles.fulfilled, (state, action) => {
                state.loading = false;
                state.roles = action.payload;
                state.success = true;
            })
            .addCase(getRoles.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Add role
        builder
            .addCase(addRole.pending, (state) => {
                state.loading = true;
                state.error = null
                state.success = false;
            })
            .addCase(addRole.fulfilled, (state, action) => {
                state.loading = false;
                state.roles.push(action.payload);
                state.success = true;
            })
            .addCase(addRole.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Edit role
        builder
            .addCase(editRole.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(editRole.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.roles.findIndex((r) => r.id === action.payload.id);
                if (index !== -1) state.roles[index] = action.payload;
                state.success = true;
            })
            .addCase(editRole.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Delete role
        builder
            .addCase(deleteRole.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteRole.fulfilled, (state, action) => {
                state.loading = false;
                state.roles = state.roles.filter((r) => r.id !== action.payload);
                state.success = true;
            })
            .addCase(deleteRole.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
});

export const {resetStatus} = rolesSlice.actions;
export default rolesSlice.reducer;
