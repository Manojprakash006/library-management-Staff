import { createAsyncThunk } from "@reduxjs/toolkit";
import dashboardService from "./dashboardService";
import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndpoints";

export const fetchStatCards = createAsyncThunk(
  "dashboard/fetchStatCards",
  async (_, { rejectWithValue }) => {
    try {
      const stats: any = await dashboardService.getStatCards();
      
      return {
        totalBooks: stats.totalBooks || 0,
        availableBooks: stats.availableBooks || 0,
        issuedBooks: stats.issuedBooks || 0,
        damagedBooks: stats.damagedBooks || 0,
        lostBooks: stats.lostBooks || 0,
        todayBookAdded: stats.todayBookAdded || 0,
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch stat cards");
    }
  }
);

export const fetchBooksAddedTodayList = createAsyncThunk(
  "dashboard/fetchBooksAddedTodayList",
  async (_, { rejectWithValue }) => {
    try {
      const responseData: any = await dashboardService.getBooksAddedTodayListApi();
      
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
      return await dashboardService.getRackDistribution();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch rack distribution");
    }
  }
);

export const fetchMembers = createAsyncThunk(
  "dashboard/fetchMembers",
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const response = await httpClient.get(API_END_POINTS.members.getAll, params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch members");
    }
  }
);

export const issueBook = createAsyncThunk(
  "dashboard/issueBook",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await httpClient.post(API_END_POINTS.issueBooks.create, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to issue book");
    }
  }
);
