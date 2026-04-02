import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchBooksStatusDistribution } from '../features/booksStatusDistribution/booksStatusDistributionThunks';
import { type BooksStatusDistribution } from '../features/booksStatusDistribution/booksStatusDistributionService';

interface BooksStatusDistributionState {
  distribution: BooksStatusDistribution;
  isLoading: boolean;
  error: string | null;
}

const initialState: BooksStatusDistributionState = {
  distribution: { available: 0, issued: 0 },
  isLoading: false,
  error: null,
};

const booksStatusDistributionSlice = createSlice({
  name: 'booksStatusDistribution',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooksStatusDistribution.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksStatusDistribution.fulfilled, (state, action: PayloadAction<BooksStatusDistribution>) => {
        state.isLoading = false;
        state.distribution = action.payload;
      })
      .addCase(fetchBooksStatusDistribution.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch books status distribution';
      });
  },
});

export default booksStatusDistributionSlice.reducer;
