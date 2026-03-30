import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "./authService";
import type { LoginCredentials } from "./authService";

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const responseData: any = await authService.login(credentials);
      console.log("Backend Login Response Payload: ", responseData);

      let token = responseData?.token || responseData?.accessToken || responseData?.data?.token || responseData?.data?.accessToken;
      let user = responseData?.user || responseData?.data?.user;

      if (!token && typeof responseData === 'string') {
        token = responseData; // Just in case the remote sends raw token string
      }

      console.log("Extracted Token:", token);

      if (token) {
        localStorage.setItem("staffToken", token);
      } else {
        console.warn("Could not find auth token in API response!");
      }

      return {
        token: token || null,
        user: user || null
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      localStorage.removeItem("staffToken");
      return null;
    } catch (error: any) {
      localStorage.removeItem("staffToken");
      return rejectWithValue(error.response?.data?.message || "Logout failed");
    }
  }
);
