import { createAsyncThunk } from '@reduxjs/toolkit';
import booksByCategoryService, { type BookCategory } from './booksByCategoryService';

export const fetchBooksByCategory = createAsyncThunk<BookCategory[], void>(
  'booksByCategory/fetchBooksByCategory',
  async (_, { rejectWithValue }) => {
    try {
      const categories = await booksByCategoryService.fetchBooksByCategory();
      return categories;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books by category');
    }
  }
);
