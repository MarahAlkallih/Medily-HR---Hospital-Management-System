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
        paymentsError: null 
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
        async (loanData, { rejectWithValue }) => {
            try {
                const response = await api.post('/loans/addPersonalLoan', loanData);
                return response.data;
            } catch (error) {
                return rejectWithValue(handleApiError(error));
            }
        }
    );


    export const createAdvancedLoan = createAsyncThunk(
        'loan/createAdvancedLoan',
        async (loanData, { rejectWithValue }) => {
            try {
                const response = await api.post('/loans/addAdvancedLoan', loanData);
                return response.data;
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
                    state.loans = [...state.loans, ...newLoans];
                    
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
                    state.loans.push(action.payload);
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
                    state.loans.push(action.payload);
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

        }
    });

    // Selectors
    export const {
        resetOperationStatus,
        resetError,
        resetCurrentLoan,
        resetLoans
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
