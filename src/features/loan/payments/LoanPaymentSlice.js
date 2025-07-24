import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAllPayments, fetchPaymentById } from './LoanPaymentServices';


export const getAllPayments = createAsyncThunk(
    'loanPayment/fetchAllPayments',
    async (loanId, { rejectWithValue }) => {
        try {
            const response = await fetchAllPayments(loanId);
            return response;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const getPaymentById = createAsyncThunk(
    'loanPayment/fetchPaymentById',
    async (paymentId, { rejectWithValue }) => {
        try {
            const response = await fetchPaymentById(paymentId);
            return response;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);


const initialState = {
    allPayments: [],
    singlePayment: null,
    loading: false,
    error: null,
    status: 'idle',
};


const loanPaymentSlice = createSlice({
    name: 'loanPayment',
    initialState,
    reducers: {
        resetPayments: (state) => {
            state.allPayments = [];
            state.singlePayment = null;
        },
        resetPaymentState: () => initialState,
    },
    extraReducers: (builder) => {
        builder
             .addCase(getAllPayments.pending, (state) => {
                state.loading = true;
                state.status = 'loading';
                state.error = null;
            })
            .addCase(getAllPayments.fulfilled, (state, action) => {
                state.loading = false;
                state.status = 'succeeded';
                state.allPayments = action.payload;
            })
            .addCase(getAllPayments.rejected, (state, action) => {
                state.loading = false;
                state.status = 'failed';
                state.error = action.payload || action.error.message;
            })

             .addCase(getPaymentById.pending, (state) => {
                state.loading = true;
                state.status = 'loading';
                state.error = null;
            })
            .addCase(getPaymentById.fulfilled, (state, action) => {
                state.loading = false;
                state.status = 'succeeded';
                state.singlePayment = action.payload;
            })
            .addCase(getPaymentById.rejected, (state, action) => {
                state.loading = false;
                state.status = 'failed';
                state.error = action.payload || action.error.message;
            });
    },
});

 export const { resetPayments, resetPaymentState } = loanPaymentSlice.actions;

 export default loanPaymentSlice.reducer;
