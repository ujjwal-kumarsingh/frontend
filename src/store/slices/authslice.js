import { createSlice } from "@reduxjs/toolkit";

const token = localStorage.getItem("token");

const slice = createSlice({
  name: "auth",
  initialState: { token: token || null, user: null },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      if (action.payload) localStorage.setItem("token", action.payload);
      else localStorage.removeItem("token");
    },
    setUser: (state, action) => { state.user = action.payload; },
    logout: (state) => { state.token = null; state.user = null; localStorage.removeItem("token"); },
  },
});

export const { setToken, setUser, logout } = slice.actions;
export default slice.reducer;
