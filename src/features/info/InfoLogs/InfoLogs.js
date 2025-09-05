import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../../app/Api.js";

export const fetchAllInfoLogs = createAsyncThunk("infoLogs/fetch",
    async ( {page = 1, limit = 10, userId}, thunkAPI ) => {
        try {
            const params = {page, limit,userId};
            const response = await api.get('/logs', {params});

            if (response.data && Array.isArray(response.data.data)) {
                return response.data;
            } else {
                return {
                    data: [],
                    total: 0,
                    page: page,
                    limit: limit,
                    totalPages: 1
                };
            }
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message ||
                error.response?.data?.error ||
                error.message || "حدث خطأ أثناء تحميل السجلات");
        }
    }
);

const infoLogsSlice = createSlice({
    name: "infoLogs",
    initialState: {
        data: [],
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            itemsPerPage: 10
        },
        loading: false,
        success: false,
        error: null
    },
    reducers: {
        resetSuccess: ( state ) => {
            state.success = false;
            state.loading = false;
            state.error = null;
        },
        setPage: ( state, action ) => {
            state.pagination.currentPage = action.payload;
        },
        setItemsPerPage: ( state, action ) => {
            state.pagination.itemsPerPage = action.payload;
        }
    },
    extraReducers: ( builder ) => {
        builder
            .addCase(fetchAllInfoLogs.pending, ( state ) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllInfoLogs.fulfilled, ( state, action ) => {
                state.loading = false;

                if (action.payload.page === 1) {

                    state.data = action.payload.data;
                } else {

                    const combined = [...state.data, ...action.payload.data];
                    const unique = combined.reduce(( acc, current ) => {
                        const exists = acc.find(item => item.id === current.id);
                        if (!exists) acc.push(current);
                        return acc;
                    }, []);
                    state.data = unique;
                }

                state.pagination = {
                    currentPage: action.payload.page || 1,
                    totalPages: action.payload.total_pages || 1,
                    totalItems: action.payload.total || 0,
                    itemsPerPage: action.payload.limit || 10
                };
            })

            .addCase(fetchAllInfoLogs.rejected, ( state, action ) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const {resetSuccess, setPage, setItemsPerPage} = infoLogsSlice.actions;
export default infoLogsSlice.reducer;
