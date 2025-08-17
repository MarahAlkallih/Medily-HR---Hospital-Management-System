    // features/loan/loanSlice.js
    import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
    import api from '../../../app/Api.js';
    import { handleApiError } from "../../../components/utils/handleApError.js";

    const initialState = {
        loans: [],

        currentPage: 1,
        totalPages: 1,
        hasMore: true,
        currentLoan: null,
        status: 'idle',
        error: null,
        operationStatus: 'idle',
        operationError: null,

        payments: [],            
        paymentsStatus: 'idle', 
        paymentsError: null ,

        statistic:{},
        statisticStatus: 'idle',
        statisticsError: null,
    };


    export const fetchAllLoans = createAsyncThunk(
        'loan/fetchAllLoans',
        async (page = 1, { rejectWithValue }) => {
            try {
                const response = await api.get(`/loans?page=${page}`);
                return {
                    data: response.data?.data ?? response.data ?? [],
                    currentPage: page,
                    totalPages: response.data?.totalPages ?? 1
                };
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );


    export const fetchLoanById = createAsyncThunk(
        'loan/fetchLoanById',
        async (id, { rejectWithValue }) => {
            try {
                const response = await api.get(`/loans/${id}`);
                return response.data;
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );


    export const createPersonalLoan = createAsyncThunk(
        'loan/createPersonalLoan',
        async (loanData, { rejectWithValue, getState }) => {
            try {
                const response = await api.post('/loans/addPersonalLoan', loanData);

                // get employee info from state
                const state = getState();
                const employee = state.employees.employees.find(e => e.id === loanData.employee_id);

                // merge data
                return {
                    ...response.data,
                    employee: employee ? { full_name: employee.full_name } : { full_name: 'غير محدد' }
                };
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );

    //same thing : get employee info from state and merge

    export const createAdvancedLoan = createAsyncThunk(
        'loan/createAdvancedLoan',
        async (loanData, { rejectWithValue, getState }) => {
            try {
                const response = await api.post('/loans/addAdvancedLoan', loanData);

                const state = getState();
                const employee = state.employees.employees.find(e => e.id === loanData.employee_id);

                return {
                    ...response.data,
                    employee: employee ? { full_name: employee.full_name } : { full_name: 'غير محدد' }
                };
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );


    export const updateLoan = createAsyncThunk(
        'loan/updateLoan',
        async ({ id, data }, { rejectWithValue }) => {
            try {
                const response = await api.patch(`/loans/${id}`, data);
                return response.data;
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );



    export const getAllPayments = createAsyncThunk(
        'loanPayment/fetchAllPayments',
        async (loanId, { rejectWithValue }) => {
            try {
                const response = await api.get(`/loans/allPayments/${loanId}`);
                const data = response.data?.data ?? response.data ?? [];
                return Array.isArray(data) ? data : [];
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );

    export const getStatistic = createAsyncThunk('loans/statistic',
        async (_, thunkAPI)=> {
        try {
            const response = await api.get(`/loans/statistics`);
            return response.data;
        }
        catch (error) {
            thunkAPI.rejectWithValue(handleApiError(error));
        }

        })

    export const addPayment = createAsyncThunk(
        'loan/addPayment',
        async ({ loan_id, value }, { rejectWithValue }) => {
            try {
                const response = await api.post(`/loans/addPayment`, { loan_id, value });
                return response.data;
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );



    const loanSlice = createSlice({
        name: 'loan',
        initialState,

        reducers: {
            resetOperationStatus: (state) => {
                state.operationStatus = 'idle';
                state.operationError = null;
            },
            resetLoans: (state) => {
                state.loans = [];
                state.currentPage = 1;
                state.totalPages = 1;
                state.hasMore = true;
           },
            resetError: (state) => {
                state.error = null;
                state.operationError = null;
            },
            resetCurrentLoan: (state) => {
                state.currentLoan = null;
            },

            resetStatistic: (state) => {
                state.statistic = {};
            }
        },


        extraReducers: (builder) => {
            builder
                .addCase(fetchAllLoans.pending, (state) => {
                    state.status = 'loading';
                    state.error = null;
                })
                .addCase(fetchAllLoans.fulfilled, (state, action) => {
                    state.status = 'succeeded';

                    const newLoans = action.payload.data;
                    const existingIds = new Set(state.loans.map(loan => loan.id));

                    const uniqueNewLoans = newLoans.filter(loan => !existingIds.has(loan.id));

                    state.loans = [...state.loans, ...uniqueNewLoans];

                    state.currentPage = action.payload.currentPage;
                    state.totalPages = action.payload.totalPages;
                    state.hasMore = action.payload.currentPage < action.payload.totalPages;
                })
                .addCase(fetchAllLoans.rejected, (state, action) => {
                    state.status = 'failed';
                    state.error = action.payload;
                })




                .addCase(fetchLoanById.pending, (state) => {
                    state.status = 'loading';
                    state.error = null;
                })
                .addCase(fetchLoanById.fulfilled, (state, action) => {
                    state.status = 'succeeded';
                    state.currentLoan = action.payload;
                })
                .addCase(fetchLoanById.rejected, (state, action) => {
                    state.status = 'failed';
                    state.error = action.payload;
                })


                //     add oersonal loan
                .addCase(createPersonalLoan.pending, (state) => {
                    state.operationStatus = 'loading';
                    state.operationError = null;
                })
                .addCase(createPersonalLoan.fulfilled, (state, action) => {
                    state.operationStatus = 'succeeded';
                    if (!Array.isArray(state.loans)) state.loans = [];


                    state.loans = [action.payload, ...state.loans];
                })
                .addCase(createPersonalLoan.rejected, (state, action) => {
                    state.operationStatus = 'failed';
                    state.operationError = action.payload;
                })


                //   create advanced loan
                .addCase(createAdvancedLoan.pending, (state) => {
                    state.operationStatus = 'loading';
                    state.operationError = null;
                })
                .addCase(createAdvancedLoan.fulfilled, (state, action) => {
                    state.operationStatus = 'succeeded';
                    if (!Array.isArray(state.loans)) state.loans = [];


                    state.loans = [action.payload, ...state.loans];
                })
                .addCase(createAdvancedLoan.rejected, (state, action) => {
                    state.operationStatus = 'failed';
                    state.operationError = action.payload;
                })

                // update loan
                .addCase(updateLoan.pending, (state) => {
                    state.operationStatus = 'loading';
                    state.operationError = null;
                })
                .addCase(updateLoan.fulfilled, (state, action) => {
                    state.operationStatus = 'succeeded';
                    if (!Array.isArray(state.loans)) state.loans = [];

                    const index = state.loans.findIndex(loan => loan.id === action.payload.id);
                    if (index !== -1) {
                        state.loans[index] = action.payload;
                    }
                    if (state.currentLoan && state.currentLoan.id === action.payload.id) {
                        state.currentLoan = action.payload;
                    }
                })
                .addCase(updateLoan.rejected, (state, action) => {
                    state.operationStatus = 'failed';
                    state.operationError = action.payload;
                })

                //getAllPayments

                .addCase(getAllPayments.pending, (state) => {
                    state.paymentsStatus = 'loading';
                    state.paymentsError = null;
                })
                .addCase(getAllPayments.fulfilled, (state, action) => {
                    state.paymentsStatus = 'succeeded';
                    state.payments = Array.isArray(action.payload) ? action.payload : [];
                })
                .addCase(getAllPayments.rejected, (state, action) => {
                    state.paymentsStatus = 'failed';
                    state.paymentsError = action.payload;
                })

            //statistic
                .addCase(getStatistic.pending, (state) => {
                    state.statisticStatus = 'loading';
                    state.statisticsError = null;
                })
                .addCase(getStatistic.fulfilled, (state, action) => {
                    state.statisticStatus = 'succeeded';
                    state.statistic = action.payload;
                })
                .addCase(getStatistic.rejected, (state, action) => {
                    state.statisticStatus = 'failed';
                    state.statisticsError = action.payload;
                })

            //add payment
                .addCase(addPayment.pending, (state) => {
                    state.operationStatus = 'loading';
                    state.operationError = null;
                })
                .addCase(addPayment.fulfilled, (state, action) => {
                    state.operationStatus = 'succeeded';

                    // add payment
                    if (!Array.isArray(state.payments)) state.payments = [];
                    state.payments = [action.payload, ...state.payments];

                    if (state.currentLoan && state.currentLoan.id === action.payload.loan_id) {
                        // update  remaining_balance
                        const paymentAmount = parseFloat(action.payload.value);
                        state.currentLoan.remaining_balance = parseFloat(state.currentLoan.remaining_balance) - paymentAmount;

                        // update status
                        if (state.currentLoan.remaining_balance <= 0) {
                            state.currentLoan.status = 'paid';
                            state.currentLoan.last_payment_date = new Date().toISOString();
                        }

                        // update payments table
                        if (state.currentLoan.payment_schedule) {
                            const nextPayment = state.currentLoan.payment_schedule.find(
                                payment => payment.status === 'pending'
                            );

                            if (nextPayment) {
                                nextPayment.paid_amount = (nextPayment.paid_amount || 0) + paymentAmount;
                                if (nextPayment.paid_amount >= nextPayment.due_amount) {
                                    nextPayment.status = 'paid';
                                }
                            }
                        }
                    }
                })
                .addCase(addPayment.rejected, (state, action) => {
                    state.operationStatus = 'failed';
                    state.operationError = action.payload;
                })


        }
    });

    // Selectors
    export const {
        resetOperationStatus,
        resetError,
        resetCurrentLoan,
        resetLoans,
        resetStatistic
    } = loanSlice.actions;


    export const selectHasMore = state => state.loan.hasMore;
    export const selectCurrentPage = state => state.loan.currentPage;
    export const selectTotalPages = state => state.loan.totalPages;


    export const selectAllLoans = state => state.loan.loans;
    export const selectLoanById = (state, loanId) => state.loan.loans.find(loan => loan.id === loanId);
    export const selectCurrentLoan = state => state.loan.currentLoan;
    export const selectLoansStatus = state => state.loan.status;
    export const selectLoansError = state => state.loan.error;
    export const selectOperationStatus = state => state.loan.operationStatus;
    export const selectOperationError = state => state.loan.operationError;

    export default loanSlice.reducer;
