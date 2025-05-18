import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    sectionTitle:"",
    paths:[],
    tabs:[]
}

const topbarSlice = createSlice({
    name:"topbar",
    initialState,
    reducers: {
        setTopbar: (state, action) => {
            const {sectionTitle, tabs, paths} = action.payload;
            state.sectionTitle = sectionTitle||"";
            state.tabs=tabs||[];
            state.paths=paths;
        },
        clearTopbar: (state, action) => {
            state.tabs=[];
            state.paths=[];
            state.sectionTitle="";
        },

    }
});

export const {setTopbar,clearTopbar } = topbarSlice.actions;
export default topbarSlice.actions;
