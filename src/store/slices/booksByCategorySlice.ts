import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchBooksByCategory } from '../features/booksByCategory/booksByCategoryThunks';
import { type BookCategory } from '../features/booksByCategory/booksByCategoryService';

interface BooksByCategoryState {
  categories: BookCategory[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BooksByCategoryState = {
  categories: [],
  isLoading: false,
  error: null,
};

const booksByCategorySlice = createSlice({
  name: 'booksByCategory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooksByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksByCategory.fulfilled, (state, action: PayloadAction<BookCategory[]>) => {
        state.isLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchBooksByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch books by category';
      });
  },
});

export default booksByCategorySlice.reducer;
