import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchMyActivityLogs } from '../features/activityLogs/activityLogsThunks';
import { type ActivitySummary, type LastActivity } from '../features/activityLogs/activityLogsService';

interface ActivityLogsState {
  totalActivitiesBooksAdded: number;
  todaysActivitiesBooksAdded: number;
  recentActivities: LastActivity[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ActivityLogsState = {
  totalActivitiesBooksAdded: 0,
  todaysActivitiesBooksAdded: 0,
  recentActivities: [],
  isLoading: false,
  error: null,
};

const activityLogsSlice = createSlice({
  name: 'activityLogs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyActivityLogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyActivityLogs.fulfilled, (state, action: PayloadAction<ActivitySummary>) => {
        console.log('Thunk fulfilled with payload:', action.payload);
        state.isLoading = false;
        state.totalActivitiesBooksAdded = action.payload.totalActivitiesBooksAdded;
        state.todaysActivitiesBooksAdded = action.payload.todaysActivitiesBooksAdded;
        state.recentActivities = action.payload.recentActivities;
        console.log('Updated state:', state);
      })
      .addCase(fetchMyActivityLogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch activity logs';
      });
  },
});

export default activityLogsSlice.reducer;
