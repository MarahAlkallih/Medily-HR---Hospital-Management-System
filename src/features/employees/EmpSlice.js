import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import * as EmpService from "./EmpService";
export const fetchEmp=createAsyncThunk("employees/fetch",
    async (_,thunkAPI)=>{
        try{
            return await EmpService.FetchEmpService();
        }catch (error){
           return thunkAPI.rejectWithValue(error.message || "حدث خطأ أثناء التحميل ");
        }
    }
);
export const addEmp=createAsyncThunk("employee/add",
    async(data,thunkAPI)=>{
        try{
            return await EmpService.AddEmpService(data);

        }catch (error){
         return thunkAPI.rejectWithValue(error.message || "حدث خطأ أثناء إضافة الموظف");
        }

    }
);
export const editEmp=createAsyncThunk("employee/edit",
    async({id,data},thunkAPI)=>{
        try{
            return await EmpService.EditEmpService(id,data);

        }catch (error){
            return thunkAPI.rejectWithValue(" حدث خطأ");
        }

    }
);
export const deleteEmp=createAsyncThunk("employee/delete",
    async({id},thunkAPI)=>{
        try{
            return await EmpService.DeleteEmpService(id);

        }catch (error){
            return thunkAPI.rejectWithValue(" حدث خطأ");
        }

    }
);

const employeeSlice=createSlice({
    name:"employees",
    initialState:{
        data:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchEmp.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchEmp.fulfilled,(state,action)=>{
            state.loading=false;
            state.data=action.payload;
            console.log(state.data)
        })
        .addCase(fetchEmp.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        });
        builder.addCase(addEmp.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(addEmp.fulfilled,(state,action)=>{
            state.loading=false;
            state.data.push(action.payload);
        })
         .addCase(addEmp.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        });
        builder.addCase(editEmp.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(editEmp.fulfilled,(state,action)=>{
            state.loading=false;
            const index = state.data.findIndex((r) => r.id === action.payload.id);
             if (index !== -1) state.data[index] = action.payload;
        })
        .addCase(editEmp.rejected,(state,action)=>{
              state.loading=false;
            state.error=action.payload;

        });
        builder.addCase(deleteEmp.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(deleteEmp.fulfilled,(state,action)=>{
             state.loading = false;
             state.data = state.data.filter((r) => r.id !== action.meta.arg);
        })
        .addCase(deleteEmp.rejected,(state,action)=>{
             state.loading=false;
            state.error=action.payload;

        })
    }
    
});
export default employeeSlice.reducer;
