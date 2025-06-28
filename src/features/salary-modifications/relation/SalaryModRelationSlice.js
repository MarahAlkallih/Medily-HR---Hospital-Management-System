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
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل جلب الفئات");
        }
    }
);

export const saveClassesForMod = createAsyncThunk(
    "salaryModRelations/saveClasses",
    async (payload, thunkAPI) => {
        try {
            return await updateClassesForSalaryMod(payload);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل تحديث الفئات");
        }
    }
);

export const getJobTitlesByMod = createAsyncThunk(
    "salaryModRelations/getJobTitles",
    async (jobTitleId, thunkAPI) => {
        try {
            return await fetchJobTitlesBySalaryMod(jobTitleId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل جلب المسميات الوظيفية");
        }
    }
);

export const saveJobTitlesForMod = createAsyncThunk(
    "salaryModRelations/saveJobTitles",
    async (payload, thunkAPI) => {
        try {
            console.log(payload)
            return await updateJobTitlesForSalaryMod(payload);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل تحديث المسميات الوظيفية");
        }
    }
);

export const getAcademicModsByMod = createAsyncThunk(
    "salaryModRelations/getAcademicMods",
    async (academicId, thunkAPI) => {
        try {
            return await fetchAcademicModsBySalaryMod(academicId);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل جلب المؤهلات الأكاديمية");
        }
    }
);

export const saveAcademicModsForMod = createAsyncThunk(
    "salaryModRelations/saveAcademicMods",
    async (payload, thunkAPI) => {
        try {
            return await updateAcademicModsForSalaryMod(payload);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "فشل تحديث المؤهلات الأكاديمية");
        }
    }
);

const initialState = {
    RelationClasses: [],
    RelationJobTitles: [],
    RelationAcademicMods: [],
    loading: false,
    relationSaving: false,
    savingClasses: false,
    savingJobs: false,
    savingAcademics: false,
    errors: {
        classes: null,
        jobs: null,
        academics: null
    },
    success: false,
};

const salaryModRelationSlice = createSlice({
    name: "salaryModRelations",
    initialState,
    reducers: {
        resetSalaryModRelationStatus: (state) => {
            state.loading = false;
            state.relationSaving = false;
            state.savingClasses = false;
            state.savingJobs = false;
            state.savingAcademics = false;
            state.errors = {
                classes: null,
                jobs: null,
                academics: null
            };
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        // ====== Fetch Classes ======
        builder
            .addCase(getClassesByMod.pending, (state) => {
                state.loading = true;
                state.errors.classes = null;
            })
            .addCase(getClassesByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationClasses = action.payload || [];
            })
            .addCase(getClassesByMod.rejected, (state, action) => {
                state.loading = false;
                state.errors.classes = action.payload || "فشل جلب الفئات";
            });

        // ====== Save Classes ======
        builder
            .addCase(saveClassesForMod.pending, (state) => {
                state.savingClasses = true;
                state.errors.classes = null;
            })
            .addCase(saveClassesForMod.fulfilled, (state, action) => {
                state.savingClasses = false;
                state.RelationClasses = action.payload.classes || [];
            })
            .addCase(saveClassesForMod.rejected, (state, action) => {
                state.savingClasses = false;
                state.errors.classes = action.payload || "فشل تحديث الفئات";
            });

        // ====== Fetch Job Titles ======
        builder
            .addCase(getJobTitlesByMod.pending, (state) => {
                state.loading = true;
                state.errors.jobs = null;
            })
            .addCase(getJobTitlesByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationJobTitles = action.payload || [];
            })
            .addCase(getJobTitlesByMod.rejected, (state, action) => {
                state.loading = false;
                state.errors.jobs = action.payload || "فشل جلب المسميات الوظيفية";
            });

        // ====== Save Job Titles ======
        builder
            .addCase(saveJobTitlesForMod.pending, (state) => {
                state.savingJobs = true;
                state.errors.jobs = null;
            })
            .addCase(saveJobTitlesForMod.fulfilled, (state, action) => {
                state.savingJobs = false;
                state.RelationJobTitles = action.payload.jobTitles || [];
            })
            .addCase(saveJobTitlesForMod.rejected, (state, action) => {
                state.savingJobs = false;
                state.errors.jobs = action.payload || "فشل تحديث المسميات الوظيفية";
            });

        // ====== Fetch Academic Qualifications ======
        builder
            .addCase(getAcademicModsByMod.pending, (state) => {
                state.loading = true;
                state.errors.academics = null;
            })
            .addCase(getAcademicModsByMod.fulfilled, (state, action) => {
                state.loading = false;
                state.RelationAcademicMods = action.payload.academicModifications || [];
            })
            .addCase(getAcademicModsByMod.rejected, (state, action) => {
                state.loading = false;
                state.errors.academics = action.payload || "فشل جلب المؤهلات الأكاديمية";
            });

        // ====== Save Academic Qualifications ======
        builder
            .addCase(saveAcademicModsForMod.pending, (state) => {
                state.savingAcademics = true;
                state.errors.academics = null;
            })
            .addCase(saveAcademicModsForMod.fulfilled, (state, action) => {
                state.savingAcademics = false;
                state.RelationAcademicMods = action.payload || [];
            })
            .addCase(saveAcademicModsForMod.rejected, (state, action) => {
                state.savingAcademics = false;
                state.errors.academics = action.payload || "فشل تحديث المؤهلات الأكاديمية";
            });
    }

});

export const { resetSalaryModRelationStatus } = salaryModRelationSlice.actions;
export default salaryModRelationSlice.reducer;
