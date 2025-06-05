import { createSlice } from "@reduxjs/toolkit";
const initialState={
    currentPage:"add",
};
const employeePageSlice=createSlice({
    name:"employeesPages",
    initialState,
    reducers:{
        setEmployeePage(state,action){
            state.currentPage=action.payload
        }
    }
});
export const {setEmployeePage}=employeePageSlice.actions;
export default employeePageSlice.reducer;
