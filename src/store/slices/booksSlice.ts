import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchBooks, fetchBooksAddedToday, fetchCategories, fetchBookCopies } from '../features/books/booksThunks';
import { type Book } from '../features/books/booksService';

interface BooksState {
  books: Book[];
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: string[];
  selectedBookCopies: any[];
}

const initialState: BooksState = {
  books: [],
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  categories: [],
  selectedBookCopies: [],
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchBooks
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.books = action.payload.data || action.payload;
        state.total = action.payload.total || state.books.length;
        state.page = action.payload.page || state.page;
        state.limit = action.payload.limit || state.limit;
        state.totalPages = action.payload.totalPages || Math.ceil(state.total / state.limit);
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch books';
      })
      // fetchBooksAddedToday
      .addCase(fetchBooksAddedToday.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksAddedToday.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.books = action.payload.data || action.payload;
        state.total = state.books.length;
        state.totalPages = 1;
        state.page = 1;
      })
      .addCase(fetchBooksAddedToday.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch books added today';
      })
      // fetchCategories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      })
      .addCase(fetchBookCopies.fulfilled, (state, action) => {
        state.selectedBookCopies = action.payload || [];
      });
  },
});

export const { setPagination } = booksSlice.actions;
export default booksSlice.reducer;
