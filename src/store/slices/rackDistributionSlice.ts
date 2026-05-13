import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchRackDistribution } from '../features/rackDistribution/rackDistributionThunks';
import type { RackDistribution } from '../features/rackDistribution/rackDistributionService';

interface RackDistributionState {
  rackDistribution: RackDistribution[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RackDistributionState = {
  rackDistribution: [],
  isLoading: false,
  error: null,
};

const rackDistributionSlice = createSlice({
  name: 'rackDistribution',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRackDistribution.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackDistribution.fulfilled, (state, action: PayloadAction<RackDistribution[]>) => {
        state.isLoading = false;
        state.rackDistribution = action.payload;
      })
      .addCase(fetchRackDistribution.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = rackDistributionSlice.actions;
export default rackDistributionSlice.reducer;
