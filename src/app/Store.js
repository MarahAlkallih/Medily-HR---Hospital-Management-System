import {configureStore} from "@reduxjs/toolkit";
import topbarReducer from "../features/layout/topbar/TopbarSlice.js";
import authSlice from "../features/auth/AuthSlice.js";

export const Store=()=> configureStore({
 reducer:{
     topbar:topbarReducer,
     auth:authSlice,
 }
});