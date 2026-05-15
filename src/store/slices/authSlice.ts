import { createSlice } from "@reduxjs/toolkit";
import { login, logout } from "../features/auth/authThunks";
import type { LoginResponse } from "../features/auth/authService";

interface AuthState {
  user: LoginResponse["user"] | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem("staffUser") || "null"),
  isLoading: false,
  error: null,
  token: localStorage.getItem("staffToken"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem("staffToken", action.payload);
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("staffToken");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        if (action.payload.user) {
          localStorage.setItem("staffUser", JSON.stringify(action.payload.user));
          const id = action.payload.user._id || action.payload.user.id;
          if (id) {
            localStorage.setItem("staffId", id);
            localStorage.setItem("userId", id);
          }
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        localStorage.removeItem("staffUser");
        localStorage.removeItem("staffId");
        localStorage.removeItem("userId");
      });
  },
});

export const { clearError, setUser, setToken, clearAuth } = authSlice.actions;
export default authSlice.reducer;
