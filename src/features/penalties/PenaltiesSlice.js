import { CreatePenalty,GetAllPenalties,GetById,PatchPenalties,DeletePenalties } from "./PenaltiesService";
import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
export const createPen= createAsyncThunk("penalties/add",async (data,thunkAPI)=>{
    try{
        return await CreatePenalty(data)

    }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});
export const fetchAllPen= createAsyncThunk("penalties/fetachall",async (_,thunkAPI)=>{
    try{
        return await GetAllPenalties();

    }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});
export const updatePen= createAsyncThunk("penalties/update",async ({id,data},thunkAPI)=>{
    try{
        return await PatchPenalties(id,data);

    }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});
export const deletePen= createAsyncThunk("penalties/delete",async (id,thunkAPI)=>{
    try{
        return await DeletePenalties(id);

    }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});
const penaltiesSlice=createSlice({
    name:"penaltiesSlice",
    initialState:{
        penalties:[],
        loading:false,
        error:null,
        success:false,
    },
     reducers: {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(createPen.pending,(state)=>{
            state.loading=true,
            state.error=null,
            state.success=false
        })
        .addCase(createPen.fulfilled,(state,action)=>{
            state.loading=false,
            state.penalties.push(action.payload),
            state.success=true

        })
        .addCase(createPen.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
            state.success=false

        })
        .addCase(fetchAllPen.pending,(state)=>{
            state.loading=true,
            state.error=null,
            state.success=false
        })
        .addCase(fetchAllPen.fulfilled,(state,action)=>{
            state.loading=false,
            state.penalties=action.payload,
            state.success=true

        })
        .addCase(fetchAllPen.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
            state.success=false

        })
        .addCase(updatePen.pending,(state)=>{
            state.loading=true,
            state.error=null,
            state.success=false
        })
        .addCase(updatePen.fulfilled,(state,action)=>{
            state.loading = false;
            const index = state.penalties.findIndex((p) => p.id === action.payload.id);
            if (index !== -1) state.penalties[index] = action.payload;
            state.success = true;

        })
        .addCase(updatePen.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
            state.success=false

        })
        .addCase(deletePen.pending,(state)=>{
            state.loading=true,
            state.error=null,
            state.success=false
        })
        .addCase(deletePen.fulfilled,(state,action)=>{
             state.loading = false;
             state.penalties = state.penalties.filter((p) => p.id !== action.payload);
             state.success = true;

        })
        .addCase(deletePen.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
            state.success=false

        })
        
    }
});
export const {resetStatus} = penaltiesSlice.actions;
export default penaltiesSlice.reducer;