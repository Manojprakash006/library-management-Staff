import { createAsyncThunk } from '@reduxjs/toolkit';
import activityLogsService, { type ActivitySummary } from './activityLogsService';

export const fetchMyActivityLogs = createAsyncThunk<ActivitySummary, void>(
  'activityLogs/fetchMyActivityLogs',
  async (_, { rejectWithValue }) => {
    try {
      const data = await activityLogsService.fetchMyActivityLogs();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch activity logs');
    }
  }
);
