import {configureStore} from "@reduxjs/toolkit";
import topbarReducer from "../features/layout/topbar/TopbarSlice.js";
import sidebarReducer from "../features/layout/sidebar/SidebarSlice.js";
import authSlice from "../features/auth/AuthSlice.js";
import employeesPageReducer from "../features/employees/EmployeesPageSlice.js"
import roleSlice from "../features/admins/roles/RoleSlice.js";
import adminsSlice from "../features/admins/AdminSlice.js";
import jobTitlesSlice from "../features/job title/jobTitlesSlice.js";
import AQSlice from "../features/academic qualifications/aqSlice.js"
import employeeSlice from "../features/employees/EmpSlice.js";
import ClassSlice from "../features/classes/ClassSlice.js";
import permissionSlice from "../features/permissions/PermissionSlice.js";
import salarySlice from "../features/salary/SalarySlice.js";
 const store= configureStore({
 reducer:{
     topbar:topbarReducer,
     auth:authSlice,
     employeespage:employeesPageReducer,
     employees:employeeSlice,
     sidebar:sidebarReducer,
     admins: adminsSlice,
     roles: roleSlice,
     jobTitles:jobTitlesSlice,
     qualifications:AQSlice,
     classes:ClassSlice,
     permissions:permissionSlice,
     salary:salarySlice
 }
});

export default store;
