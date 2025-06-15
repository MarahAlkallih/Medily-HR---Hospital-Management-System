import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {createAdmin} from './AdminService.js'

export const addAdmin = createAsyncThunk('admins/add', async (data,thunkAPI) => {
    try {
        return await createAdmin(data)
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشلت عملية إضافة مشرف جديد");
    }
})

const adminsSlice = createSlice({
    name: "admins",
    initialState: {
        admins: [],
        errors: null,
        loading: false,
        success: false,
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
            .addCase(addAdmin.pending, (state) => {
                state.loading = true;
                state.errors = null;
                state.success = false;
            })
            .addCase(addAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.admins.push(action.payload);
                state.success = true;
                state.errors= null;
            })
            .addCase(addAdmin.rejected, (state, action) => {
                state.loading = false;
                state.errors = action.payload;
                state.success = false;
            })

    }
})

export default adminsSlice.reducer;
