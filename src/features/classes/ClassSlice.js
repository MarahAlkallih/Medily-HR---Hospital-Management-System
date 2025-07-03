import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {createClass, fetchClasses, removeClass, updateClass} from "./ClassService.js";

export const getClasses = createAsyncThunk('classes/get', async (_, thunkAPI) => {
    try {
        return await fetchClasses();
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل عرض الفئات");
    }
})

export const addClass = createAsyncThunk('classes/add', async (data, thunkAPI) => {
    try {
        return await createClass(data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل اضافة الفئات");
    }
})

export const editClass = createAsyncThunk('classes/update', async ({id,data}, thunkAPI) => {
    try {
        return await updateClass(id,data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل تعديل الفئات");
    }
})

export const deleteClass = createAsyncThunk('classes/delete', async (id, thunkAPI) => {
    try {
        return await removeClass(id);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل حذف الفئات");
    }
})


const classesSlice = createSlice({
    name: "classesSlice",
    initialState: {
        classes: [],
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
        // Get calss
        builder
            .addCase(getClasses.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getClasses.fulfilled, (state, action) => {
                state.loading = false;
                state.classes = action.payload;
                state.success = true;
            })
            .addCase(getClasses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Add class
        builder
            .addCase(addClass.pending, (state) => {
                state.loading = true;
                state.error = null
                state.success = false;
            })
            .addCase(addClass.fulfilled, (state, action) => {
                state.loading = false;
                state.classes.push(action.payload);
                state.success = true;
            })
            .addCase(addClass.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Edit class
        builder
            .addCase(editClass.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(editClass.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.classes.findIndex((c) => c.id === action.payload.id);
                if (index !== -1) state.classes[index] = action.payload;
                state.success = true;
            })
            .addCase(editClass.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Delete class
        builder
            .addCase(deleteClass.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteClass.fulfilled, (state, action) => {
                state.loading = false;
                state.classes = state.classes.filter(classes => classes.id !== action.payload);
                state.success = true;
            })
            .addCase(deleteClass.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
})

export const {resetStatus} = classesSlice.actions;
export default classesSlice.reducer;
