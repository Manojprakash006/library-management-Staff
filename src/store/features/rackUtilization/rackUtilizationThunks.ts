import { createAsyncThunk } from '@reduxjs/toolkit';
import rackUtilizationService, { type RackUtilization } from './rackUtilizationService';

export const fetchRackUtilization = createAsyncThunk<RackUtilization[], void>(
  'rackUtilization/fetchRackUtilization',
  async (_, { rejectWithValue }) => {
    try {
      const racks = await rackUtilizationService.fetchRackUtilization();
      return racks;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rack utilization');
    }
  }
);
