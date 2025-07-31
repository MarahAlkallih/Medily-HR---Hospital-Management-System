// features/loan/loanSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../../app/Api.js';


const initialState = {
    loans: [],
    currentLoan: null,
    status: 'idle',
    error: null,
    operationStatus: 'idle',
    operationError: null
};


export const fetchAllLoans = createAsyncThunk(
    'loan/fetchAllLoans',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/loans');
            return response.data || [];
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


const handleApiError = (error) => {

    console.error('API Error:', error);


    if (error.response) {

        return error.response.data?.message ||
            error.response.data?.error ||
            `خطأ في الخادم: ${error.response.status}`;
    } else if (error.request) {

        return 'لا يوجد استجابة من الخادم';
    } else {

        return error.message || 'حدث خطأ غير متوقع';
    }
};

const loanSlice = createSlice({
    name: 'loan',
    initialState,
    reducers: {

        resetOperationStatus: (state) => {
            state.operationStatus = 'idle';
            state.operationError = null;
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
                state.loans = action.payload;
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


            .addCase(createPersonalLoan.pending, (state) => {
                state.operationStatus = 'loading';
                state.operationError = null;
            })
            .addCase(createPersonalLoan.fulfilled, (state, action) => {
                state.operationStatus = 'succeeded';

                state.loans.push(action.payload);
            })
            .addCase(createPersonalLoan.rejected, (state, action) => {
                state.operationStatus = 'failed';
                state.operationError = action.payload;
            })


            .addCase(createAdvancedLoan.pending, (state) => {
                state.operationStatus = 'loading';
                state.operationError = null;
            })
            .addCase(createAdvancedLoan.fulfilled, (state, action) => {
                state.operationStatus = 'succeeded';

                state.loans.push(action.payload);
            })
            .addCase(createAdvancedLoan.rejected, (state, action) => {
                state.operationStatus = 'failed';
                state.operationError = action.payload;
            })


            .addCase(updateLoan.pending, (state) => {
                state.operationStatus = 'loading';
                state.operationError = null;
            })
            .addCase(updateLoan.fulfilled, (state, action) => {
                state.operationStatus = 'succeeded';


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
            });
    }
});


export const {
    resetOperationStatus,
    resetError,
    resetCurrentLoan
} = loanSlice.actions;


export const selectAllLoans = state => state.loan.loans;
export const selectLoanById = (state, loanId) => state.loan.loans.find(loan => loan.id === loanId);
export const selectCurrentLoan = state => state.loan.currentLoan;
export const selectLoansStatus = state => state.loan.status;
export const selectLoansError = state => state.loan.error;
export const selectOperationStatus = state => state.loan.operationStatus;
export const selectOperationError = state => state.loan.operationError;


export default loanSlice.reducer;
