import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import FetchEmpService from "./FetchEmpService";
export const FetchEmp=createAsyncThunk("employees/fetchEmployees",
    async (_,thunkAPI)=>{
        try{
            const response=await FetchEmpService("");
        }catch (error){
            return thunkAPI.rejectWithValue("فشل التحميل");
        }
    }
);
const fetchEmployeeSlice=createSlice({
    name:"fetchEmp",
    initialState:{
        data:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(FetchEmp.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(FetchEmp.fulfilled,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        .addCase(FetchEmp.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
    }
});
export default fetchEmployeeSlice.reducer;