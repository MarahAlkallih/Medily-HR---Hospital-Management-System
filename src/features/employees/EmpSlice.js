import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as EmpService from "./EmpService";

export const fetchEmp = createAsyncThunk("employees/fetch",
    async ({ page = 1, limit = 10 ,name}, thunkAPI) => {
        try {
            return await EmpService.FetchEmpService(page, limit,name);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "حدث خطأ أثناء التحميل ");
        }
    }
);

export const fetchByID = createAsyncThunk("employees/fetchbyid",
    async (id, thunkAPI) => {
        try {
            return await EmpService.GetByIDSevice(id);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "حدث خطأ أثناء التحميل ");
        }
    }
);


export const addEmp = createAsyncThunk("employee/add",
    async (data, thunkAPI) => {
        try {
            return await EmpService.AddEmpService(data);

        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||  "حدث خطأ أثناء إضافة الموظف");
        }

    }
);
export const editEmp = createAsyncThunk("employee/edit",
    async ({ id, data }, thunkAPI) => {
        try {
            return await EmpService.EditEmpService(id, data);

        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || " حدث خطأ");
        }

    }
);
export const deleteEmp = createAsyncThunk("employee/delete",
    async ( id , thunkAPI) => {
        try {
            return await EmpService.DeleteEmpService(id);

        } catch (error) {
            return thunkAPI.rejectWithValue( error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || " حدث خطأ" );
        }

    }
);

const employeeSlice = createSlice({
    name: "employees",
    initialState: {
        data: [],
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            itemsPerPage: 10
        },
        selectedEmployee: null,
        loading: false,
        success:false,
        error: null
    },
    reducers: {
    resetSuccess: (state) => {
    state.success = false;
    state.loading = false;
    state.error = null;
    },
    setPage: (state, action) => {
        state.pagination.currentPage = action.payload;
    },
    setItemsPerPage: (state, action) => {
        state.pagination.itemsPerPage = action.payload;
    }

},

    extraReducers: (builder) => {
        builder
            .addCase(fetchEmp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.data;
                state.pagination = {
                    currentPage: action.payload.page || 1,
                    totalPages: action.payload.totalPages || 1,
                    totalItems: action.payload.total || 0,
                    itemsPerPage: action.payload.limit || 10
                };
            })
            .addCase(fetchEmp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
        builder.addCase(fetchByID.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(fetchByID.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedEmployee = action.payload;

            })
            .addCase(fetchByID.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
        builder.addCase(addEmp.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(addEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.success=true;
                state.data.push(action.payload);
                state.success = true;
            })
            .addCase(addEmp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
        builder
            .addCase(editEmp.pending, (state) => {
            state.loading = true;
            state.error = null;
            })
            .addCase(editEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.success=true;
                const updatedEmp = action.payload.data;
                if (!updatedEmp) return;

                const index = state.data.findIndex((r) => r.id === updatedEmp.id);
                if (index !== -1) state.data[index] = updatedEmp;
            })
            .addCase(editEmp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;

            });
        builder.addCase(deleteEmp.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(deleteEmp.fulfilled, (state, action) => {
                state.loading = false;
                state.success=true;
                state.data = state.data.filter((r) => r.id !== action.meta.arg);
            })
            .addCase(deleteEmp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;

            })
    }

});
export const { resetSuccess , setPage, setItemsPerPage } = employeeSlice.actions;
export default employeeSlice.reducer;
