import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchMyContribution } from '../features/myContribution/myContributionThunks';
import { type MyContribution } from '../features/myContribution/myContributionService';

interface MyContributionState {
  contribution: MyContribution;
  isLoading: boolean;
  error: string | null;
}

const initialState: MyContributionState = {
  contribution: { totalActivities: 0, todaysActivities: 0 },
  isLoading: false,
  error: null,
};

const myContributionSlice = createSlice({
  name: 'myContribution',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyContribution.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyContribution.fulfilled, (state, action: PayloadAction<MyContribution>) => {
        state.isLoading = false;
        state.contribution = action.payload;
      })
      .addCase(fetchMyContribution.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch my contribution';
      });
  },
});

export default myContributionSlice.reducer;
