import { createAsyncThunk } from "@reduxjs/toolkit";
import dashboardService from "./dashboardService";

export const fetchStatCards = createAsyncThunk(
  "dashboard/fetchStatCards",
  async (_, { rejectWithValue }) => {
    try {
      const stats: any = await dashboardService.getStatCards();
      console.log("Stat Cards Response: ", stats);
      
      // Service already extracted data, use directly
      return {
        totalBooks: stats.totalBooks || 0,
        availableBooks: stats.availableBooks || 0,
        issuedBooks: stats.issuedBooks || 0,
        todayBookAdded: stats.todayBookAdded || 0,
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch stat cards");
    }
  }
);

export const fetchBooksAddedToday = createAsyncThunk(
  "dashboard/fetchBooksAddedToday",
  async (_, { rejectWithValue }) => {
    try {
      const responseData: any = await dashboardService.getBooksAddedToday();
      console.log("Books Added Today Response: ", responseData);
      
      return responseData?.data || [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch books added today");
    }
  }
);

export const fetchRecentActivities = createAsyncThunk(
  "dashboard/fetchRecentActivities",
  async (_, { rejectWithValue }) => {
    try {
      const responseData: any = await dashboardService.getRecentActivities();
      console.log("Recent Activities Response: ", responseData);
      
      return responseData?.data || [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch recent activities");
    }
  }
);

export const fetchRackDistribution = createAsyncThunk(
  "dashboard/fetchRackDistribution",
  async (_, { rejectWithValue }) => {
    try {
      const responseData: any = await dashboardService.getRackDistribution();
      console.log("Rack Distribution Response: ", responseData);
      
      return responseData?.data || [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch rack distribution");
    }
  }
);
