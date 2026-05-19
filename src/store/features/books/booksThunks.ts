import { createAsyncThunk } from '@reduxjs/toolkit';
import booksService, { type Book } from './booksService';

export const fetchBooks = createAsyncThunk<any, any>(
  'books/fetchBooks',
  async (params, { rejectWithValue }) => {
    try {
      const books = await booksService.fetchBooks(params);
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

export const fetchCategories = createAsyncThunk<string[], void>(
  'books/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const categories = await booksService.fetchCategories();
      return categories;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
    }
  }
);
export const fetchBookCopies = createAsyncThunk<any, string>(
  'books/fetchBookCopies',
  async (id, { rejectWithValue }) => {
    try {
      return await booksService.fetchBookCopies(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch book copies');
    }
  }
);
