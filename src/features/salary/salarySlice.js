    import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
    import {
        fetchSalaries,
        fetchSalaryDetails,
        calculateByClasses,
        calculateByJobTitles,
        calculateByEmployees, calculateByAcademicQualifications
    } from './salaryServices.js';

    const initialState = {
        list: [],
        details: null,
        salaryCount: 0,
        totalSalaries: 0,
        status: 'idle',
        error: null,
        pagination: {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0
        },
        filters: {
            month: new Date().toISOString().slice(0, 7),
            classIds: [],
            jobTitleIds: [],
        }
    };


    export const getSalaries = createAsyncThunk(
        'salary/getSalaries',
        async (filters, { rejectWithValue }) => {
            try {
                console.table(filters);
                return await fetchSalaries(filters);
            } catch (error) {
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message ||  'فشل في تحميل البيانات');
            }
        }
    );

    export const getSalaryDetails = createAsyncThunk(
        'salary/getDetails',
        async (id, { rejectWithValue }) => {
            try {
                return await fetchSalaryDetails(id);
            } catch (error) {
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message || 'فشل في تحميل التفاصيل');
            }
        }
    );


    export const calculateSalariesByClass = createAsyncThunk(
        'salary/calculateByClass',
        async ( {classIds,recalculate}, { rejectWithValue }) => {
            try {
                return await calculateByClasses(classIds,recalculate);
            } catch (error) {
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message ||  'فشل في احتساب الرواتب حسب الفئات');
            }
        }
    );


    export const calculateSalariesByJobTitle = createAsyncThunk(
        'salary/calculateByJobTitle',
        async ( {jobTitleIds,recalculate}, { rejectWithValue }) => {
            try {
                return await calculateByJobTitles(jobTitleIds,recalculate);
            } catch (error) {
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message ||  'فشل في احتساب الرواتب حسب الوظائف');
            }
        }
    );


    export const calculateSalariesByEmployees = createAsyncThunk(
        'salary/calculateByEmployees',
        async ({ids,recalculate}, { rejectWithValue }) => {
            try {


                return await calculateByEmployees(ids,recalculate);


            } catch (error) {

                if (error.message === 'Network Error') {
                    return rejectWithValue('فشل الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.');
                }
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message ||  'فشل في احتساب الرواتب حسب الموظفين');
            }
        }
    );

    export const calculateSalariesByAcademicQualifications = createAsyncThunk(
        'salary/calculateByAcademicQualifications',
        async ({aqIds,recalculate}, { rejectWithValue }) => {
            try {
                return await calculateByAcademicQualifications(aqIds,recalculate);
            } catch (error) {
                return rejectWithValue(error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message ||  'فشل في احتساب الرواتب حسب الموظفين');
            }
        }
    );

    const salarySlice = createSlice({
        name: 'salary',
        initialState,
        reducers: {
            setFilters: (state, action) => {

                const newFilters = { ...action.payload };

                if (newFilters.month) {

                    const year = new Date().getFullYear();
                    const month = newFilters.month.toString().padStart(2, '0');
                    newFilters.month = `${year}-${month}`;
                }

                state.filters = {  ...newFilters };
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
                    state.list = action.payload.data;


                    state.pagination = {
                        page: action.payload.page || 1,
                        limit: action.payload.limit || 10,
                        total: action.payload.total || 0,
                        totalPages: action.payload.totalPages || 0
                    };


                    state.salaryCount = action.payload.total || 0;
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
                    state.salaryCount = action.payload.salary_count || 0;
                    state.totalSalaries = action.payload.total_salaries || 0;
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
                    state.salaryCount = action.payload.salary_count || 0;
                    state.totalSalaries = action.payload.total_salaries || 0;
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
                    state.salaryCount = action.payload.salary_count || 0;
                    state.totalSalaries = action.payload.total_salaries || 0;
                })
                .addCase(calculateSalariesByEmployees.rejected, (state, action) => {
                    state.status = 'failed';
                    state.error = action.payload;
                })
                .addCase(calculateSalariesByAcademicQualifications.pending, (state) => {
                    state.status = 'loading';
                })
                .addCase(calculateSalariesByAcademicQualifications.fulfilled, (state, action) => {
                    state.status = 'succeeded';
                    state.list = action.payload;
                    state.salaryCount = action.payload.salary_count || 0;
                    state.totalSalaries = action.payload.total_salaries || 0;
                })
                .addCase(calculateSalariesByAcademicQualifications.rejected, (state, action) => {
                    state.status = 'failed';
                    state.error = action.payload;
                });


        }
    });

    export const { setFilters, resetSalaryState } = salarySlice.actions;
    export default salarySlice.reducer;
