import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const loadUser = () => {
  try {
    const data = localStorage.getItem("currentUser");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: loadUser(),
    isLoggedIn: !!loadUser(),
  },
  reducers: {
    signup: (state, action) => {
      const { name, email, password } = action.payload;
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const exists = users.some((u) => u.email === email);
      if (exists) return; // handled with error return from component instead, see below

      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));

      const user = { name, email };
      state.user = user;
      state.isLoggedIn = true;
      localStorage.setItem("currentUser", JSON.stringify(user));
    },
    login: (state, action) => {
      const user = { name: action.payload.name, email: action.payload.email };
      state.user = user;
      state.isLoggedIn = true;
      localStorage.setItem("currentUser", JSON.stringify(user));
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      localStorage.removeItem("currentUser");
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export const selectUser = (state) => state.auth.user;
export const selectIsLoggedIn = (state) => state.auth.isLoggedIn;
export default authSlice.reducer;