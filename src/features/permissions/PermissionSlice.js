import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    fetchPermissions,
    fetchRolePermissions,
    selectRolesPermissions
} from "./PermissionService.js";


export const getAllPermissions = createAsyncThunk('permissions/getAll', async (_, thunkAPI) => {
    try {
        return await fetchPermissions();
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل في جلب التصاريح');
    }
});


export const getPermissionsByRole = createAsyncThunk('permissions/getByRole', async (roleId, thunkAPI) => {
    try {
        return await fetchRolePermissions(roleId);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل في جلب تصاريح الدور');
    }
});


export const assignPermissionsToRole = createAsyncThunk('permissions/assignToRole', async ({ roleId, permissions }, thunkAPI) => {
    try {
        return await selectRolesPermissions(roleId, permissions);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل في تحديد التصاريح للدور');
    }
});


const permissionSlice = createSlice({
    name: "permissions",
    initialState: {
        allPermissions: [],
        rolePermissions: [],
        loading: false,
        error: null,
        success: false,
    },
    reducers: {
        resetPermissionStatus: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        // get permissions
        builder
            .addCase(getAllPermissions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllPermissions.fulfilled, (state, action) => {
                state.loading = false;
                state.allPermissions = action.payload;
                state.success = true;
            })
            .addCase(getAllPermissions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // get role permission
        builder
            .addCase(getPermissionsByRole.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPermissionsByRole.fulfilled, (state, action) => {
                state.loading = false;
                state.rolePermissions = action.payload;
                state.success = true;
            })
            .addCase(getPermissionsByRole.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // select permission role
        builder
            .addCase(assignPermissionsToRole.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(assignPermissionsToRole.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(assignPermissionsToRole.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { resetPermissionStatus } = permissionSlice.actions;
export default permissionSlice.reducer;
