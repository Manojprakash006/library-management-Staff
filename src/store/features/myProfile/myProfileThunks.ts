import { createAsyncThunk } from '@reduxjs/toolkit';
import myProfileService, { type MyProfile } from './myProfileService';

export const fetchMyProfile = createAsyncThunk<MyProfile, void>(
  'myProfile/fetchMyProfile',
  async (_, { rejectWithValue }) => {
    try {
      const profile = await myProfileService.fetchMyProfile();
      return profile;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);
