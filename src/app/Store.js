import {configureStore} from "@reduxjs/toolkit";
import topbarReducer from "../features/layout/topbar/TopbarSlice.js";
import authSlice from "../features/auth/AuthSlice.js";

 const store= configureStore({
 reducer:{
     topbar:topbarReducer,
     auth:authSlice,
 }
});

export default  store;