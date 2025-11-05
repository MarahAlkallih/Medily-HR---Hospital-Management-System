import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { 
    fetchContracts, 
    createContract, 
    updateContract, 
    removeContract 
} from "./ContractSevice";

// Async Thunks
export const getContracts = createAsyncThunk('contracts/get', async (_, thunkAPI) => {
    try {
        return await fetchContracts();
    } catch (error) {
        const errorMessage = error.response?.data?.message ||
                            error.response?.data?.error ||
                            error.message || 
                            "فشل في تحميل العقود";
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const addContract = createAsyncThunk('contracts/add', async (data, thunkAPI) => {
    try {
        return await createContract(data);
    } catch (error) {
        const errorMessage = error.response?.data?.message ||
                            error.response?.data?.error ||
                            error.message || 
                            "فشل في إضافة العقد";
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const editContract = createAsyncThunk('contracts/update', async ({ id, data }, thunkAPI) => {
    try {
        return await updateContract(id, data);
    } catch (error) {
        const errorMessage = error.response?.data?.message ||
                            error.response?.data?.error ||
                            error.message || 
                            "فشل في تعديل العقد";
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const deleteContract = createAsyncThunk('contracts/delete', async (id, thunkAPI) => {
    try {
        await removeContract(id);
        return id; // Return the deleted ID for state update
    } catch (error) {
        const errorMessage = error.response?.data?.message ||
                            error.response?.data?.error ||
                            error.message || 
                            "فشل في حذف العقد";
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

// Initial State
const initialState = {
    contracts: [],
    loading: false,
    error: null,
    success: false
};

// Slice
const contractSlice = createSlice({
    name: "contracts",
    initialState,
    reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        // Get Contracts
        builder
            .addCase(getContracts.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getContracts.fulfilled, (state, action) => {
                state.loading = false;
                state.contracts = action.payload;
                state.success = true;
            })
            .addCase(getContracts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Add Contract
        builder
            .addCase(addContract.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(addContract.fulfilled, (state, action) => {
                state.loading = false;
                state.contracts.push(action.payload);
                state.success = true;
            })
            .addCase(addContract.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Edit Contract
        builder
            .addCase(editContract.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(editContract.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.contracts.findIndex(contract => contract.id === action.payload.id);
                if (index !== -1) {
                    state.contracts[index] = action.payload;
                }
                state.success = true;
            })
            .addCase(editContract.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // Delete Contract
        builder
            .addCase(deleteContract.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteContract.fulfilled, (state, action) => {
                state.loading = false;
                state.contracts = state.contracts.filter(contract => contract.id !== action.payload);
                state.success = true;
            })
            .addCase(deleteContract.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
    },
});

export const { resetStatus, clearError } = contractSlice.actions;
export default contractSlice.reducer;