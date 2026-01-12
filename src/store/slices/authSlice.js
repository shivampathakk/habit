import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  userId: null,
  role: null,
  name: "",
  email: "",
  profileImage: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action) {
      const { userId, role, name, email, profileImage } = action.payload;
      state.isLoggedIn = true;
      state.userId = userId;
      state.role = role;
      state.name = name || "";
      state.email = email || "";
      state.profileImage = profileImage || "";
    },
    updateProfile(state, action) {
      const { name, profileImage } = action.payload;
      if (name !== undefined) state.name = name;
      if (profileImage !== undefined) state.profileImage = profileImage;
    },
    logout() {
      return initialState;
    },
  },
});

export const { setAuth, updateProfile, logout } = authSlice.actions;
export default authSlice.reducer;
