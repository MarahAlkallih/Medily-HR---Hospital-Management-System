import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {
    createSalaryMod,
    fetchSalaryMod,
    fetchSalaryModById,
    removeSalaryMod,
    updateSalaryMod
} from "./SalaryModService.js";

export const addSalaryMod = createAsyncThunk('salaryMod/add',async (data,thunkAPI) =>{
    try {
        return await createSalaryMod(data);
    }
    catch (error) {
        return  thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشلت الاضافة ');
    }
})

export  const getAllSalaryMod = createAsyncThunk('salaryMod/get' ,async (type,thunkAPI) =>{
    try {
        return await fetchSalaryMod(type);
    }
    catch (error) {
        return  thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل جلب البيانات');
    }
})

export const getOneSalaryMod = createAsyncThunk('salaryMod/getOne' , async (id, thunkAPI) => {
    try {
        return await fetchSalaryModById(id);
    }
    catch (error){
        return  thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل جلب البيانات');
    }
})

export const editSalaryMod = createAsyncThunk('salaryMod/edit' ,async ( {id,data},thunkAPI) => {
    try {
        console.table(data);
        console.log(id);

        return await updateSalaryMod(id,data);
    }
    catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل التعديل');
    }
})

export const deleteSalaryMod = createAsyncThunk('salaryMod/delete' ,async (id,thunkAPI) => {
    try {
        return await removeSalaryMod(id);
    }
    catch (error) {
        return  thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  'فشل الحذف');
    }
})

const SalaryModSlice = createSlice({
    name: 'salaryMod',
    initialState: {
        salaryMods: [],
        oneSalaryMod: null,
        error: null,
        loading:false,
        success:false
    },
    reducers:{
        resetStatus: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        // get salaryMods
        builder
            .addCase(getAllSalaryMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllSalaryMod.fulfilled, (state, action) => {
                state.loading = false;
                state.salaryMods = action.payload;
                state.success = true;
            })
            .addCase(getAllSalaryMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // get one salaryMod
        builder
            .addCase(getOneSalaryMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getOneSalaryMod.fulfilled, (state, action) => {
                state.loading = false;
                state.oneSalaryMod = action.payload;
                state.success = true;
            })
            .addCase(getOneSalaryMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // add salary mod
        builder
            .addCase(addSalaryMod.pending, (state) => {
                state.loading = true;
                state.error = null
                state.success = false;
            })
            .addCase(addSalaryMod.fulfilled, (state, action) => {
                state.loading = false;
                state.salaryMods.push(action.payload);
                state.success = true;
            })
            .addCase(addSalaryMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });

        // edit salaryMods
        builder
            .addCase(editSalaryMod.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(editSalaryMod.fulfilled, (state,action) => {
                state.loading = false;
                const index = state.salaryMods.findIndex((s) => s.id === action.payload.id);
                if (index !== -1) state.salaryMods[index] = action.payload;
                state.success = true;
            })
            .addCase(editSalaryMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // delete SalaryMod
        builder
            .addCase(deleteSalaryMod.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(deleteSalaryMod.fulfilled, (state, action) => {
                state.loading = false;
                state.salaryMods = state.salaryMods.filter(mod => mod.id !== action.meta.arg);
                state.success = true;
            })
            .addCase(deleteSalaryMod.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            });
        }
    });

export const {resetStatus} =SalaryModSlice.actions
export default SalaryModSlice.reducer;
