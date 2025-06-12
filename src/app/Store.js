import {configureStore} from "@reduxjs/toolkit";
import topbarReducer from "../features/layout/topbar/TopbarSlice.js";
import sidebarReducer from "../features/layout/sidebar/SidebarSlice.js";
import authSlice from "../features/auth/AuthSlice.js";
import employeesPageReducer from "../features/employees/EmployeesPageSlice.js"
 const store= configureStore({
 reducer:{
     topbar:topbarReducer,
     auth:authSlice,
     employeespage:employeesPageReducer,
     sidebar:sidebarReducer,
     
 }
});

export default  store;
