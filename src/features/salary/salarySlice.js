import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
    fetchSalaries,
    fetchSalaryDetails,
    calculateByClasses,
    calculateByJobTitles,
    calculateByEmployees
} from './salaryServices.js';

const initialState = {
    list: [],
    details: null,
    status: 'idle',
    error: null,
    filters: {
        month: new Date().toISOString().slice(0, 7),
        classIds: [],
        jobTitleIds: [],
    }
};

// جلب الرواتب حسب الفلاتر (للشهر والفئة والوظيفة)
export const getSalaries = createAsyncThunk(
    'salary/getSalaries',
    async (filters, { rejectWithValue }) => {
        try {
            return await fetchSalaries(filters);
        } catch (err) {
            return rejectWithValue(err.response?.data || 'فشل في تحميل البيانات');
        }
    }
);

// جلب تفاصيل راتب موظف محدد
export const getSalaryDetails = createAsyncThunk(
    'salary/getDetails',
    async (id, { rejectWithValue }) => {
        try {
            return await fetchSalaryDetails(id);
        } catch (err) {
            return rejectWithValue(err.response?.data || 'فشل في تحميل التفاصيل');
        }
    }
);

// احتساب حسب الفئات
export const calculateSalariesByClass = createAsyncThunk(
    'salary/calculateByClass',
    async (classIds, { rejectWithValue }) => {
        try {
            return await calculateByClasses(classIds);
        } catch (err) {
            return rejectWithValue(err.response?.data || 'فشل في احتساب الرواتب حسب الفئات');
        }
    }
);

// احتساب حسب الوظائف
export const calculateSalariesByJobTitle = createAsyncThunk(
    'salary/calculateByJobTitle',
    async (jobTitleIds, { rejectWithValue }) => {
        try {
            return await calculateByJobTitles(jobTitleIds);
        } catch (err) {
            return rejectWithValue(err.response?.data || 'فشل في احتساب الرواتب حسب الوظائف');
        }
    }
);

// احتساب حسب الموظفين (مخصص لاحقًا)
export const calculateSalariesByEmployees = createAsyncThunk(
    'salary/calculateByEmployees',
    async (employeeIds, { rejectWithValue }) => {
        try {
            return await calculateByEmployees(employeeIds);
        } catch (err) {
            return rejectWithValue(err.response?.data || 'فشل في احتساب الرواتب حسب الموظفين');
        }
    }
);

const salarySlice = createSlice({
    name: 'salary',
    initialState,
    reducers: {
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        resetSalaryState: (state) => {
            state.list = [];
            state.details = null;
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSalaries.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(getSalaries.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(getSalaries.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })


            .addCase(getSalaryDetails.fulfilled, (state, action) => {
                state.details = action.payload;
            })


            .addCase(calculateSalariesByClass.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(calculateSalariesByClass.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(calculateSalariesByClass.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })


            .addCase(calculateSalariesByJobTitle.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(calculateSalariesByJobTitle.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(calculateSalariesByJobTitle.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })


            .addCase(calculateSalariesByEmployees.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(calculateSalariesByEmployees.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(calculateSalariesByEmployees.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export const { setFilters, resetSalaryState } = salarySlice.actions;
export default salarySlice.reducer;
