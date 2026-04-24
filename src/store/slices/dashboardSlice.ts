import { createSlice } from "@reduxjs/toolkit";
import {
  fetchStatCards,
  fetchBooksAddedTodayList,
  fetchRecentActivities,
  fetchRackDistribution,
} from "../features/dashboard/dashboardThunks";
import type { StatCardsResponse } from "../features/dashboard/dashboardService";

interface DashboardState extends StatCardsResponse {
  booksAddedToday: any[];
  recentActivities: any[];
  rackDistribution: any[];
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  totalBooks: 0,
  availableBooks: 0,
  issuedBooks: 0,
  todayBookAdded: 0,
  booksAddedToday: [],
  recentActivities: [],
  rackDistribution: [],
  isLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    clearDashboardError: (state) => {
      state.error = null;
    },
    resetDashboard: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Stat Cards
      .addCase(fetchStatCards.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStatCards.fulfilled, (state, action) => {
        state.isLoading = false;
        state.totalBooks = action.payload.totalBooks;
        state.availableBooks = action.payload.availableBooks;
        state.issuedBooks = action.payload.issuedBooks;
        state.todayBookAdded = action.payload.todayBookAdded;
      })
      .addCase(fetchStatCards.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Books Added Today
      .addCase(fetchBooksAddedTodayList.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksAddedTodayList.fulfilled, (state, action) => {
        state.isLoading = false;
        state.booksAddedToday = action.payload || [];
      })
      .addCase(fetchBooksAddedTodayList.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Recent Activities
      .addCase(fetchRecentActivities.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecentActivities.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recentActivities = action.payload;
      })
      .addCase(fetchRecentActivities.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Rack Distribution
      .addCase(fetchRackDistribution.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackDistribution.fulfilled, (state, action) => {
        state.isLoading = false;
        state.rackDistribution = action.payload;
      })
      .addCase(fetchRackDistribution.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearDashboardError, resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
