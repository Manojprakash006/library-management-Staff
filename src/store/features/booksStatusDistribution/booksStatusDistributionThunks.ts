import { createAsyncThunk } from '@reduxjs/toolkit';
import booksStatusDistributionService, { type BooksStatusDistribution } from './booksStatusDistributionService';

export const fetchBooksStatusDistribution = createAsyncThunk<BooksStatusDistribution, void>(
  'booksStatusDistribution/fetchBooksStatusDistribution',
  async (_, { rejectWithValue }) => {
    try {
      const data = await booksStatusDistributionService.fetchBooksStatusDistribution();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books status distribution');
    }
  }
);
