import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import { getAll } from "./SalaryModsService.js";
export const getAllMods=createAsyncThunk('employees/getAllMods',async (id,thunkAPI)=>{
    try{
        return await getAll(id);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||  "فشل عرض البيانات");
    }
});
const EmpSalaryModsSlice=createSlice({
    name:"empSalaryModsSlice",
    initialState:{
        allMods:{},
        loading: false,
        error: null,
        success:false
    },
     reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getAllMods.pending,(state)=>{
            state.loading=true;
            state.error=null;
            state.success=false;
        })
        .addCase(getAllMods.fulfilled,(state,action)=>{
            state.loading=false;
            state.allMods=action.payload;
            state.success=true;

        })
        .addCase(getAllMods.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
            state.error=true;
        })
    }
});
export const {resetStatus} = EmpSalaryModsSlice.actions;
export default EmpSalaryModsSlice.reducer;
