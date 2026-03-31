import { createAsyncThunk } from '@reduxjs/toolkit';
import rackDistributionService from './rackDistributionService';

export const fetchRackDistribution = createAsyncThunk(
  'rackDistribution/fetchRackDistribution',
  async (_, thunkAPI) => {
    try {
      return await rackDistributionService.fetchRackDistribution();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch rack distribution');
    }
  }
);
