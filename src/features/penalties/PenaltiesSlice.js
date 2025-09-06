import {
    CreatePenalty,
    GetAllPenalties,
    EmployeePenalties,
    PatchPenalties,
    DeletePenalties,
    GetById,
    PatchVerify,
    PatchPleat
} from "./PenaltiesService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getErrorMessage } from "../../components/utils/errorMessage";

const handleError = (error, thunkAPI) => {
    return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message
    );
};

// ================= Thunks =================

export const createPen = createAsyncThunk(
    "penalties/add",
    async (data, thunkAPI) => {
        try {
            const res = await CreatePenalty(data);
            return res.penalty;
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const fetchEmpPen = createAsyncThunk(
    "penalties/employee/fetch",
    async ({ empId, page = 1, limit = 10 }, thunkAPI) => {
        try {
            const res = await EmployeePenalties(empId, {page, limit});
            return {
                penalties: Array.isArray(res?.data) ? res.data : [],
                page: res.page,
                limit: res.limit,
                total: res.total,
                totalPages: res.totalPages,
            };
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const fetchPenById = createAsyncThunk(
    "penalties/fetch",
    async (id, thunkAPI) => {
        try {
            return await GetById(id);
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const fetchAllPen = createAsyncThunk(
    "penalties/fetchall",
    async (params = {}, thunkAPI) => {
        try {
            const res = await GetAllPenalties(params);
            return {
                penalties: Array.isArray(res?.data) ? res.data : [],
                page: res.page,
                limit: res.limit,
                total: res.total,
                totalPages: res.totalPages,
            };
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);



export const updatePen = createAsyncThunk(
    "penalties/update",
    async ({ id, data }, thunkAPI) => {
        try {
            return await PatchPenalties(id, data);
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const verifyPen = createAsyncThunk(
    "penalties/verify",
    async (data, thunkAPI) => {
        try {
            return await PatchVerify(data);
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const platePen = createAsyncThunk(
    "penalties/plate",
    async (data, thunkAPI) => {
        try {
            return await PatchPleat(data);
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);


export const deletePen = createAsyncThunk(
    "penalties/delete",
    async (id, thunkAPI) => {
        try {
            await DeletePenalties(id);
            return id;
        } catch (error) {
            return handleError(error, thunkAPI);
        }
    }
);

// ================= Slice =================

const penaltiesSlice = createSlice({
    name: "penaltiesSlice",
    initialState: {
        penalties: [],
        penalty: null,
        loading: false,
        error: null,
        addSuccess: false,
        updateSuccess: false,
        verifySuccess: false,
        plateSuccess: false,
        deleteSuccess: false,
        pagination: {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
        },
    },
    reducers: {
        resetStatus: (state) => {
            state.addSuccess = false;
            state.updateSuccess = false;
            state.verifySuccess = false;
            state.plateSuccess = false;
            state.deleteSuccess = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder

            .addCase(fetchAllPen.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllPen.fulfilled, (state, action) => {
                state.loading = false;
                state.penalties = action.payload.penalties;
                console.log(action.payload.penalties); //
                state.pagination = {
                    page: action.payload.page,
                    limit: action.payload.limit,
                    total: action.payload.total,
                    totalPages: action.payload.totalPages,
                };
            })
            .addCase(fetchAllPen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })



        // ===== Create Penalty =====
            .addCase(createPen.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.addSuccess = false;
            })
            .addCase(createPen.fulfilled, (state, action) => {
                state.loading = false;
                state.penalties.push(action.payload);
                state.addSuccess = true;
            })
            .addCase(createPen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.addSuccess = false;
            })

            // ===== Fetch Employee Penalties (with pagination) =====
            .addCase(fetchEmpPen.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchEmpPen.fulfilled, (state, action) => {
                state.loading = false;
                state.penalties = action.payload.penalties;
                state.pagination = {
                    page: action.payload.page,
                    limit: action.payload.limit,
                    total: action.payload.total,
                    totalPages: action.payload.totalPages,
                };
            })
            .addCase(fetchEmpPen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ===== Fetch Penalty by ID =====
            .addCase(fetchPenById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPenById.fulfilled, (state, action) => {
                state.loading = false;
                state.penalty = action.payload;
            })
            .addCase(fetchPenById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ===== Update Penalty =====
            .addCase(updatePen.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.updateSuccess = false;
            })
            .addCase(updatePen.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.penalties.findIndex((p) => p.id === action.payload.id);
                if (index !== -1) state.penalties[index] = action.payload;
                state.updateSuccess = true;
            })
            .addCase(updatePen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.updateSuccess = false;
            })

            // ===== Verify Penalty =====
            .addCase(verifyPen.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.verifySuccess = false;
            })
            .addCase(verifyPen.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.penalties.findIndex((p) => p.id === action.payload.id);
                if (index !== -1) state.penalties[index] = action.payload;
                state.verifySuccess = true;
            })
            .addCase(verifyPen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.verifySuccess = false;
            })

            // ===== Plate Penalty =====
            .addCase(platePen.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.plateSuccess = false;
            })
            .addCase(platePen.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.penalties.findIndex((p) => p.id === action.payload.id);
                if (index !== -1) state.penalties[index] = action.payload;
                state.plateSuccess = true;
            })
            .addCase(platePen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.plateSuccess = false;
            })

            // ===== Delete Penalty =====
            .addCase(deletePen.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.deleteSuccess = false;
            })
            .addCase(deletePen.fulfilled, (state, action) => {
                state.loading = false;
                state.penalties = state.penalties.filter((p) => p.id !== action.payload);
                state.deleteSuccess = true;
            })
            .addCase(deletePen.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.deleteSuccess = false;
            });
    },
});

export const { resetStatus } = penaltiesSlice.actions;
export default penaltiesSlice.reducer;
