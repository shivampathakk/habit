import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, endpoints } from "../../services/api";

export const fetchHabits = createAsyncThunk("habits/fetch", async ({ userId }) => {
  const res = await api.get(`${endpoints.habits}?userId=${userId}`);
  return res.data || [];
});

export const createHabit = createAsyncThunk("habits/create", async ({ payload }) => {
  const res = await api.post(endpoints.habits, payload);
  return res.data;
});

export const patchHabit = createAsyncThunk("habits/patch", async ({ id, patch }) => {
  const res = await api.patch(`${endpoints.habits}/${id}`, patch);
  return res.data;
});

export const deleteHabit = createAsyncThunk("habits/delete", async ({ id }) => {
  await api.delete(`${endpoints.habits}/${id}`);
  return id;
});

const initialState = {
  items: [],
  loading: false,
  error: null,
  // UI state
  search: "",
  filter: { priority: "all", status: "all", frequency: "all" },
  sort: "streak_desc",
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setFilter(state, action) {
      state.filter = { ...state.filter, ...action.payload };
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
    resetFilterSort(state) {
      state.search = "";
      state.filter = { priority: "all", status: "all", frequency: "all" };
      state.sort = "streak_desc";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchHabits.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchHabits.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error?.message || "Failed to load habits";
      })
      .addCase(createHabit.fulfilled, (s, a) => {
        s.items = [a.payload, ...s.items];
      })
      .addCase(patchHabit.fulfilled, (s, a) => {
        const idx = s.items.findIndex((x) => x.id === a.payload.id);
        if (idx >= 0) s.items[idx] = a.payload;
      })
      .addCase(deleteHabit.fulfilled, (s, a) => {
        s.items = s.items.filter((x) => x.id !== a.payload);
      });
  },
});

export const { setSearch, setFilter, setSort, resetFilterSort } = habitsSlice.actions;
export default habitsSlice.reducer;
