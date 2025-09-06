import { CreatePenalty,GetAllPenalties,EmployeePenalties,PatchPenalties,DeletePenalties,GetById ,PatchVerify,PatchPleat } from "./PenaltiesService";
import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import {getErrorMessage} from "../../components/utils/errorMessage";
export const createPen= createAsyncThunk("penalties/add",async (data,thunkAPI)=>{
    try{
        return await CreatePenalty(data)

    }catch(error){
   notifyError(getErrorMessage(error));
    }
});
export const fetchEmpPen=createAsyncThunk ("penalties/employee/fetch",async (id,thunkAPI)=>{
    try{
        return await EmployeePenalties(id)
    }
    catch(error){
   notifyError(getErrorMessage(error));
    }
});
export const fetchPenById=createAsyncThunk ("penalties/fetch",async (id,thunkAPI)=>{
    try{
        return await GetById(id)
    }
    catch(error){
   return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});

export const fetchAllPen = createAsyncThunk(
    "penalties/fetchall",
    async (params = {}, thunkAPI) => {
        try {
            return await GetAllPenalties(params);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message
            );
        }
    }
);

export const updatePen= createAsyncThunk(
  "penalties/update",
  async ({id,data}, thunkAPI) => {
    try {
      return await PatchPenalties(id,data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message
      );
    }
  }
);

export const verifyPen=createAsyncThunk("penalties/verify",async (data,thunkAPI)=>{
    try{
        return await PatchVerify(data);

    }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
            error.response?.data?.error ||
            error.message);
    }
});
export const platePen=createAsyncThunk("penalties/plate",async (data,thunkAPI)=>{
    try{
        return await PatchPleat(data);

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
        penalty: null,
        loading:false,
        error:null,
        success:false,
        updateSuccess:false,
        addSuccess:false,
        verfySuccess:false,
        plateSuccess:false,
        pagination: {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
        },
    },
     reducers: {
        resetStatus: (state) => {
  state.success = false;
  state.verfySuccess = false;
  state.plateSuccess = false;
  state.addSuccess=false;
  state.error = null;
  state.updateSuccess=false;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(createPen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.addSuccess=false
        })
        .addCase(createPen.fulfilled,(state,action)=>{
            state.loading=false
            state.penalties.push(action.payload.penalty)
            state.addSuccess=true

        })
        .addCase(createPen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.addSuccess=false

        })
        .addCase(fetchEmpPen.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmpPen.fulfilled, (state, action) => {
        state.loading = false;
        state.penalties = action.payload?.data ?? []; 
      })
      .addCase(fetchEmpPen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
           .addCase(fetchPenById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPenById.fulfilled, (state, action) => {
        state.loading = false;
        state.penalty = action.payload ?? null; 
      })
      .addCase(fetchPenById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
        .addCase(fetchAllPen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.success=false
        })
            .addCase(fetchAllPen.fulfilled, (state, action) => {
                state.loading = false;
                state.penalties = action.payload;
                state.pagination = {
                    page: action.payload.page,
                    limit: action.payload.limit,
                    total: action.payload.total,
                    totalPages: action.payload.totalPages,
                };
                state.success = true;
            })

        .addCase(fetchAllPen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.success=false

        })
        .addCase(updatePen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.updateSuccess=false
        })
        .addCase(updatePen.fulfilled,(state,action)=>{
            state.loading = false;
            const index = state.penalties.findIndex((p) => p.id === action.payload.id);
            if (index !== -1) state.penalties[index] = action.payload;
            state.updateSuccess = true;

        })
        .addCase(updatePen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.updateSuccess=false

        })
          .addCase(verifyPen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.verfySuccess=false
        })
        .addCase(verifyPen.fulfilled,(state,action)=>{
            state.loading = false;
            const index = state.penalties.data.findIndex((p) => p.id === action.payload.id);
    if (index !== -1) state.penalties.data[index] = action.payload;
    state.verfySuccess = true;

        })
        .addCase(verifyPen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.verfySuccess=false

        })
        .addCase(platePen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.success=false
        })
        .addCase(platePen.fulfilled,(state,action)=>{
            state.loading = false;
             const index = state.penalties.data.findIndex((p) => p.id === action.payload.id);
    if (index !== -1) state.penalties.data[index] = action.payload;
    state.plateSuccess = true;

        })
        .addCase(platePen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.plateSuccess=false

        })
        .addCase(deletePen.pending,(state)=>{
            state.loading=true
            state.error=null
            state.success=false
        })
        .addCase(deletePen.fulfilled,(state,action)=>{
             state.loading = false;
             state.penalties = state.penalties.filter((p) => p.id !== action.payload);
             state.success = true;

        })
        .addCase(deletePen.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            state.success=false

        })
        
    }
});
export const {resetStatus} = penaltiesSlice.actions;
export default penaltiesSlice.reducer;
