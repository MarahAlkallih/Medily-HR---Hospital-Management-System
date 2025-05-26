import {configureStore} from "@reduxjs/toolkit";
import topbarReducer from "../features/layout/topbar/TopbarSlice.js";

export const Store=()=> configureStore({
 reducer:{
     topbar:topbarReducer,
    
 }
});