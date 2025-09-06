import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addModsForEmp, deleteMods, getAll, getDirect } from "./EmpSalaryModsService.js";

export const getAllMods = createAsyncThunk(
    "empSalaryMods/getAllMods",
    async (empId, { rejectWithValue }) => {
        try {
            const response = await getAll(empId);
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const getDirectMods = createAsyncThunk(
    "empSalaryMods/getDirectMods",
    async (empId, { rejectWithValue }) => {
        try {
            const response = await getDirect(empId);
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const addMods = createAsyncThunk(
    "empSalaryMods/addMods",
    async ({ empId, id }, { rejectWithValue }) => {
        try {
            const response = await addModsForEmp(empId, id);
            return response;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const deleteModsForEmp = createAsyncThunk(
    "empSalaryMods/deleteModsForEmp",
    async ({ empId, id, modType }, { rejectWithValue }) => {
        try {
            await deleteMods(empId, id);
            return { id, modType };
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

const EmpSalaryModsSlice = createSlice({
    name: "empSalaryMods",
    initialState: {
        generalAllowances: [],
        generalDeductions: [],
        directAllowances: [],
        directDeductions: [],
        employeeInfo: null,
        loading: false,
        error: null,
        addSuccess: false,
        deleteSuccess: false,
    },

    reducers: {
        resetStatus: (state) => {
            state.error = null;
            state.addSuccess = false;
            state.deleteSuccess = false;
        },
        clearError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // getAllMods
            .addCase(getAllMods.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllMods.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload) {
                    state.generalAllowances = action.payload.allowances || [];
                    state.generalDeductions = action.payload.deductions || [];
                    state.employeeInfo = {
                        id: action.payload.id,
                        full_name: action.payload.full_name,
                    };
                }
            })
            .addCase(getAllMods.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // getDirectMods
            .addCase(getDirectMods.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getDirectMods.fulfilled, (state, action) => {
                state.loading = false;
                console.log(action.payload) // result undefined
                if (action.payload) {
                    state.directAllowances = action.payload.allowances || [];
                    state.directDeductions = action.payload.deductions || [];
                }
            })
            .addCase(getDirectMods.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // addMods
            .addCase(addMods.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.addSuccess = false;
            })
            .addCase(addMods.fulfilled, (state, action) => {
                state.loading = false;
                state.addSuccess = true;

                if (action.payload) {
                    const mod = action.payload;

                    if (mod.mod_type === "allowance") {

                        const exists = state.directAllowances.some(m => m.id === mod.id);
                        if (!exists) {
                            state.directAllowances = [...state.directAllowances, mod];
                        }
                    } else if (mod.mod_type === "deduction") {

                        const exists = state.directDeductions.some(m => m.id === mod.id);
                        if (!exists) {
                            state.directDeductions = [...state.directDeductions, mod];
                        }
                    }
                }
            })
            .addCase(addMods.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.addSuccess = false;
            })

            // deleteModsForEmp
            .addCase(deleteModsForEmp.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.deleteSuccess = false;
            })
            .addCase(deleteModsForEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.deleteSuccess = true;

                const { id, modType } = action.payload;

                if (modType === "allowance") {
                    state.directAllowances = state.directAllowances.filter(mod => mod.id !== id);
                } else if (modType === "deduction") {
                    state.directDeductions = state.directDeductions.filter(mod => mod.id !== id);
                }
            })
            .addCase(deleteModsForEmp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.deleteSuccess = false;
            });
    },
});

export const { resetStatus, clearError } = EmpSalaryModsSlice.actions;
export default EmpSalaryModsSlice.reducer;
