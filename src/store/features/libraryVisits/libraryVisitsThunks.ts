import { createAsyncThunk } from '@reduxjs/toolkit';
import libraryVisitsService, { type LibraryVisit } from './libraryVisitsService';

export const fetchTodaysVisitors = createAsyncThunk<LibraryVisit[], void>(
  'libraryVisits/fetchTodaysVisitors',
  async (_, { rejectWithValue }) => {
    try {
      const visits = await libraryVisitsService.fetchTodaysVisitors();
      return visits;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch today\'s visitors');
    }
  }
);

export const fetchVisitsByDate = createAsyncThunk<LibraryVisit[], string>(
  'libraryVisits/fetchVisitsByDate',
  async (date, { rejectWithValue }) => {
    try {
      const visits = await libraryVisitsService.fetchVisitsByDate(date);
      return visits;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch visitors for ' + date);
    }
  }
);

export const checkInMember = createAsyncThunk<any, {
  memberId: string;
  purpose?: string;
  bookId?: string;
  notes?: string;
}>(
  'libraryVisits/checkInMember',
  async (data, { rejectWithValue }) => {
    try {
      const result = await libraryVisitsService.checkInMember(data);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to check in member');
    }
  }
);

export const checkOutMember = createAsyncThunk<any, {
  visitId: string;
  notes?: string;
}>(
  'libraryVisits/checkOutMember',
  async (data, { rejectWithValue }) => {
    try {
      const result = await libraryVisitsService.checkOutMember(data);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to check out member');
    }
  }
);
