import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {createAQ, fetchAQ, removeAQ, updateAQ} from "./aqService.js";

export const getAQ = createAsyncThunk('AQ/get', async (_, thunkAPI) => {
    try {
        return await fetchAQ();
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل عرض الوظائف");
    }
})

export const addAQ = createAsyncThunk('AQ/add', async (data, thunkAPI) => {
    try {
        return await createAQ(data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل اضافة وظيفة");
    }
})

export const editAQ = createAsyncThunk('AQ/update', async ({id,data}, thunkAPI) => {
    try {
        return await updateAQ(id,data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل تعديل الوظيفة");
    }
})

export const deleteAQ = createAsyncThunk('AQ/delete', async (id, thunkAPI) => {
    try {
        return await removeAQ(id);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "فشل حذف الوظيفة");
    }
})


const AQSlice = createSlice({
    name: "academicQualificationSlice",
    initialState: {
        aq: [],
        loading: false,
        error: null,
        success:false,
    },
    reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
            state.loading=false;
        }
    },
    extraReducers: (builder) => {
        // Get job
        builder
            .addCase(getAQ.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getAQ.fulfilled, (state, action) => {
                state.loading = false;
                state.aq = action.payload;
                state.success = true;
            })
            .addCase(getAQ.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Add job
        builder
            .addCase(addAQ.pending, (state) => {
                state.loading = true;
                state.error = null
                state.success = false;
            })
            .addCase(addAQ.fulfilled, (state, action) => {
                state.loading = false;
                state.aq.push(action.payload);
                state.success = true;
            })
            .addCase(addAQ.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Edit job
        builder
            .addCase(editAQ.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(editAQ.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.aq.findIndex((r) => r.id === action.payload.id);
                if (index !== -1) state.roles[index] = action.payload;
                state.success = true;
            })
            .addCase(editAQ.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Delete job
        builder
            .addCase(deleteAQ.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteAQ.fulfilled, (state, action) => {
                state.loading = false;
                state.aq = state.aq.filter(aq => aq.id !== action.payload);
                state.success = true;
            })
            .addCase(deleteAQ.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
})

export const {resetStatus} = AQSlice.actions;
export default AQSlice.reducer;
