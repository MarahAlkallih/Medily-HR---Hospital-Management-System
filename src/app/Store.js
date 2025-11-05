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
import salaryModSlice from "../features/salary-modifications/CRUD/SalaryModSlice.js";
import salaryModRelationSlice from "../features/salary-modifications/relation/SalaryModRelationSlice.js";
import  salaryReducer from "../features/salary/salarySlice.js"
import empSalaryModsSlice from "../features/employees/SalaryMods/EmpSalaryModsSlice.js";
import loanSlice from "../features/loan/crud/LoanSlice.js";
import penaltiesSlice from "../features/penalties/PenaltiesSlice.js"
import infoLogsSlice from "../features/info/InfoLogs/InfoLogs.js"
import loginLogsSlice from "../features/info/logins/AuthLogsSlice.js";
import statisticsSlice from "../features/statistic/statisticSlice.js";
import ContractSlice from "../features/contracts/ContractSlice.js";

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
     salary: salaryReducer,
     salaryMod:salaryModSlice,
     salaryModRelations:salaryModRelationSlice,
     empSalaryMods:empSalaryModsSlice,
     loan:loanSlice,
     penalties:penaltiesSlice,
     infoLogs:infoLogsSlice,
     loginLogs:loginLogsSlice,
     statistics: statisticsSlice,
     contracts: ContractSlice,

 }
});

export default store;
