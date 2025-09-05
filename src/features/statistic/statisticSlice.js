
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from "../../app/Api.js";


export const getStatistic = createAsyncThunk(
    'statistics/getStatistic',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/statistics');
            return response.data;
        } catch (e) {
            return rejectWithValue(e.response?.data || e.message);
        }
    }
);

const initialState = {
    data: null,
    loading: false,
    error: null,
};

const statisticsSlice = createSlice({
    name: 'statistics',
    initialState,
    reducers: {
        clearStatistics: (state) => {
            state.data = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getStatistic.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getStatistic.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
                state.error = null;
            })
            .addCase(getStatistic.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.data = null;
            });
    },
});

export const { clearStatistics } = statisticsSlice.actions;
export default statisticsSlice.reducer;
