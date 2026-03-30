import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchBooks } from '../features/books/booksThunks';
import { type Book } from '../features/books/booksService';

interface BooksState {
  books: Book[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BooksState = {
  books: [],
  isLoading: false,
  error: null,
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action: PayloadAction<Book[]>) => {
        state.isLoading = false;
        state.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch books';
      });
  },
});

export default booksSlice.reducer;
