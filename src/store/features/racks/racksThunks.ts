import { createAsyncThunk } from '@reduxjs/toolkit';
import racksService, { type Rack } from './racksService';

export const fetchRacks = createAsyncThunk<Rack[], void>(
  'racks/fetchRacks',
  async (_, { rejectWithValue }) => {
    try {
      const racks = await racksService.fetchRacks();
      return racks;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch racks');
    }
  }
);

export const fetchRackByNumber = createAsyncThunk<Rack, string>(
  'racks/fetchRackByNumber',
  async (rackNumber, { rejectWithValue }) => {
    try {
      const rack = await racksService.fetchRackByNumber(rackNumber);
      return rack;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rack details');
    }
  }
);
