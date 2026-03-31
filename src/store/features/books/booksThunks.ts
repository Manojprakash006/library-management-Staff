import { createAsyncThunk } from '@reduxjs/toolkit';
import booksService, { type Book } from './booksService';

export const fetchBooks = createAsyncThunk<Book[], void>(
  'books/fetchBooks',
  async (_, { rejectWithValue }) => {
    try {
      const books = await booksService.fetchBooks();
      return books;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books');
    }
  }
);

export const fetchBooksAddedToday = createAsyncThunk<Book[], void>(
  'books/fetchBooksAddedToday',
  async (_, { rejectWithValue }) => {
    try {
      const books = await booksService.fetchBooksAddedToday();
      return books;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books added today');
    }
  }
);
