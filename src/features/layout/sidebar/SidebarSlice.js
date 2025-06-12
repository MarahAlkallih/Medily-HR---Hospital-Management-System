import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    collapsed: false,
};

const sidebarSlice = createSlice({
    name: 'sidebar',
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.collapsed = !state.collapsed;
        },
        setSidebarCollapsed: (state, action) => {
            state.collapsed = action.payload;
        }
    },
});

export const { toggleSidebar, setSidebarCollapsed } = sidebarSlice.actions;
export default sidebarSlice.reducer;
