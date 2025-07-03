import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {createJobTitle, deleteJobTitle, fetchJobTitles, updateJobTitle} from "./jobTitleService.js";

export const getJobs = createAsyncThunk('jobs/get', async (_, thunkAPI) => {
    try {
        return await fetchJobTitles();
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل عرض الوظائف");
    }
})

export const addJob = createAsyncThunk('jobs/add', async (data, thunkAPI) => {
    try {
        return await createJobTitle(data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل اضافة وظيفة");
    }
})

export const editJob = createAsyncThunk('jobs/update', async ({id,data}, thunkAPI) => {
    try {
        return await updateJobTitle(id,data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل تعديل الوظيفة");
    }
})

export const deleteJob = createAsyncThunk('jobs/delete', async (id, thunkAPI) => {
    try {
        return await deleteJobTitle(id);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل حذف الوظيفة");
    }
})


const jobTitlesSlice = createSlice({
    name: "jobTitlesSlice",
    initialState: {
        jobTitles: [],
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
        // Get job
        builder
            .addCase(getJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.jobTitles = action.payload;
                state.success = true;
            })
            .addCase(getJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Add job
        builder
            .addCase(addJob.pending, (state) => {
                state.loading = true;
                state.error = null
                state.success = false;
            })
            .addCase(addJob.fulfilled, (state, action) => {
                state.loading = false;
                state.jobTitles.push(action.payload);
                state.success = true;
            })
            .addCase(addJob.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Edit job
        builder
            .addCase(editJob.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(editJob.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.jobTitles.findIndex((j) => j.id === action.payload.id);
                if (index !== -1) state.jobTitles[index] = action.payload;
                state.success = true;
            })
            .addCase(editJob.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Delete job
        builder
            .addCase(deleteJob.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteJob.fulfilled, (state, action) => {
                state.loading = false;
                state.jobTitles = state.jobTitles.filter((j) => j.id !== action.payload);
                state.success = true;
            })
            .addCase(deleteJob.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
})
export const {resetStatus} = jobTitlesSlice.actions;
export default jobTitlesSlice.reducer;
