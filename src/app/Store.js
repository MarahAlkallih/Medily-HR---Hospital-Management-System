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
import EmpSalaryModsSlice from "../features/SalaryMods/SalaryModsSlice.js";
import Loan from "../scenes/loan/Loan.jsx";
import loansTable from "../components/laon/loan-table/LoansTable.jsx";
import loanSlice from "../features/loan/crud/LoanSlice.js";
import EmpSalaryModsSlice from "../features/employees/SalaryMods/SalaryModsSlice.js";
import penaltiesSlice from "../features/penalties/PenaltiesSlice.js";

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
     empSalaryModsSlice:EmpSalaryModsSlice,
     loan:loanSlice,
     penalties:penaltiesSlice,

 }
});

export default store;
