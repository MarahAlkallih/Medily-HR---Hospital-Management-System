import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAll, addModsForEmp, deleteMods } from "./SalaryModsService";
export const getAllMods = createAsyncThunk('employees/getAllMods', async (id, thunkAPI) => {
  try {
    return await getAll(id);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message ||
      error.response?.data?.error ||
      error.message || "فشل عرض البيانات");
  }
});
export const addMods = createAsyncThunk(
  'employees/addMods',
  async ({ empId, id }, thunkAPI) => {
    try {
      return await addModsForEmp(empId, id);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "فشل إرسال البيانات"
      );
    }
  }
);
export const deleteModsForEmp = createAsyncThunk(
  'employees/deleteMods',
  async ({ empId, id }, thunkAPI) => {
    try {
      return await deleteMods(empId, id);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "فشل إرسال البيانات"
      );
    }
  }
);

const EmpSalaryModsSlice = createSlice({
  name: "empSalaryModsSlice",
  initialState: {
    allMods: {},
    loading: false,
    error: null,
    success: false,
    addSuccess: false,
    deleteSuccess: false,
  },
  reducers: {
    resetStatus: (state) => {
      state.success = false;
      state.error = null;
      state.addSuccess = false;
      state.deleteSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getAllMods.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    })
      .addCase(getAllMods.fulfilled, (state, action) => {
        state.loading = false;
        state.allMods = action.payload;
        state.success = true;

      })
      .addCase(getAllMods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.error = true;
      })
      .addCase(addMods.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.addSuccess = false;
      })
      .addCase(addMods.fulfilled, (state, action) => {
        state.loading = false;
        state.addSuccess = true;
        state.allMods.employee_mods.push(action.payload);
      })
      .addCase(addMods.rejected, (state, action) => {
        state.loading = false;
        console.error("خطأ أثناء الإضافة:", action);
        state.error = action.payload;
        state.addSuccess = false;
      })
      .addCase(deleteModsForEmp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.deleteSuccess = false;
      })
      .addCase(deleteModsForEmp.fulfilled, (state, action) => {
        state.loading = false;
        state.deleteSuccess = true;
        const deletedId = action.meta.arg.id;
        state.allMods.employee_mods = state.allMods.employee_mods.filter(mod => mod.id !== deletedId);
      })
      .addCase(deleteModsForEmp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.deleteSuccess = false;
      });


  }
});
export const { resetStatus } = EmpSalaryModsSlice.actions;
export default EmpSalaryModsSlice.reducer;
