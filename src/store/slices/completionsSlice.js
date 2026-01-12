import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, endpoints } from "../../services/api";
import { todayKey } from "../../utils/date";

export const fetchCompletionsByUser = createAsyncThunk("completions/fetchByUser", async ({ userId }) => {
  const res = await api.get(`${endpoints.completions}?userId=${userId}`);
  return res.data || [];
});

export const toggleTodayCompletion = createAsyncThunk(
  "completions/toggleToday",
  async ({ habitId, userId, done }) => {
    const date = todayKey();
    const q = `${endpoints.completions}?habitId=${habitId}&userId=${userId}&date=${date}`;
    const existing = await api.get(q);
    if (existing.data?.length) {
      const row = existing.data[0];
      const patched = await api.patch(`${endpoints.completions}/${row.id}`, { done, updatedAt: Date.now() });
      return patched.data;
    }
    const created = await api.post(endpoints.completions, {
      habitId,
      userId,
      date,
      done,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return created.data;
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const completionsSlice = createSlice({
  name: "completions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompletionsByUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchCompletionsByUser.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchCompletionsByUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error?.message || "Failed to load completions";
      })
      .addCase(toggleTodayCompletion.fulfilled, (s, a) => {
        const idx = s.items.findIndex((x) => x.id === a.payload.id);
        if (idx >= 0) s.items[idx] = a.payload;
        else s.items = [a.payload, ...s.items];
      });
  },
});

export default completionsSlice.reducer;
