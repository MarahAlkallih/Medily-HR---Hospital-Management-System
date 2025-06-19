import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../app/Api.js";

export const getSalaryOverview =  createAsyncThunk('salary/get',async (_,thunkAPI) => {
    try {
        const response = await api.get('/salaries')
        console.log(response.data);
        return response.data
    }
    catch (error){
        return thunkAPI.rejectWithValue( error?.response?.data?.message || 'فشب عرض الرواتب')
    }
})

const salarySlice = createSlice({
    name: "salary",
    initialState: {
        data: [],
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
        builder
            .addCase(getSalaryOverview.pending, (state,action) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(getSalaryOverview.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = true;
                state.data = action.payload
            })
            .addCase(getSalaryOverview.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })
    }
})

export const {resetStatus} = salarySlice.actions;
export default salarySlice.reducer;
