import { createAsyncThunk } from '@reduxjs/toolkit';
import myContributionService, { type MyContribution } from './myContributionService';

export const fetchMyContribution = createAsyncThunk<MyContribution, void>(
  'myContribution/fetchMyContribution',
  async (_, { rejectWithValue }) => {
    try {
      const data = await myContributionService.fetchMyContribution();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch my contribution');
    }
  }
);
