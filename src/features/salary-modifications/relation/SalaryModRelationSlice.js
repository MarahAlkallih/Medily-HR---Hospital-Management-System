import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchClassesBySalaryMod,
    updateClassesForSalaryMod,
    fetchJobTitlesBySalaryMod,
    updateJobTitlesForSalaryMod,
    fetchAcademicModsBySalaryMod,
    updateAcademicModsForSalaryMod,
} from "./SalaryModRelationService";

// Async thunks
export const getClassesByMod = createAsyncThunk(
    "salaryModRelations/getClasses",
    async (classId, thunkAPI) => {
        try {
            return await fetchClassesBySalaryMod(classId);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل جلب الفئات");
        }
    }
);

export const saveClassesForMod = createAsyncThunk(
    "salaryModRelations/saveClasses",
    async (payload, thunkAPI) => {
        try {
            return await updateClassesForSalaryMod(payload);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل تحديث الفئات");
        }
    }
);

export const getJobTitlesByMod = createAsyncThunk(
    "salaryModRelations/getJobTitles",
    async (jobTitleId, thunkAPI) => {
        try {
            return await fetchJobTitlesBySalaryMod(jobTitleId);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل جلب المسميات الوظيفية");
        }
    }
);

export const saveJobTitlesForMod = createAsyncThunk(
    "salaryModRelations/saveJobTitles",
    async (payload, thunkAPI) => {
        try {
            return await updateJobTitlesForSalaryMod(payload);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل تحديث المسميات الوظيفية");
        }
    }
);

export const getAcademicModsByMod = createAsyncThunk(
    "salaryModRelations/getAcademicMods",
    async (academicId, thunkAPI) => {
        try {
            return await fetchAcademicModsBySalaryMod(academicId);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل جلب المؤهلات الأكاديمية");
        }
    }
);

export const saveAcademicModsForMod = createAsyncThunk(
    "salaryModRelations/saveAcademicMods",
    async (payload, thunkAPI) => {
        try {
            return await updateAcademicModsForSalaryMod(payload);
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "فشل تحديث المؤهلات الأكاديمية");
        }
    }
);

const initialState = {
    RelationClasses: [],
    RelationJobTitles: [],
    RelationAcademicMods: [],
    loading: false,
    error: null,
    success: false,
};

const salaryModRelationSlice = createSlice({
    name: "salaryModRelations",
    initialState,
    reducers: {
        resetSalaryModRelationStatus: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        // Classes
        builder
            .addCase(getClassesByMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getClassesByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationClasses = action.payload;
                state.success = true;
            })
            .addCase(getClassesByMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(saveClassesForMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(saveClassesForMod.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(saveClassesForMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // Job Titles
        builder
            .addCase(getJobTitlesByMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getJobTitlesByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationJobTitles = action.payload;
                state.success = true;
            })
            .addCase(getJobTitlesByMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(saveJobTitlesForMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(saveJobTitlesForMod.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(saveJobTitlesForMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // Academic Qualifications
        builder
            .addCase(getAcademicModsByMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAcademicModsByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationAcademicMods = action.payload;
                state.success = true;
            })
            .addCase(getAcademicModsByMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(saveAcademicModsForMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(saveAcademicModsForMod.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(saveAcademicModsForMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { resetSalaryModRelationStatus } = salaryModRelationSlice.actions;
export default salaryModRelationSlice.reducer;
