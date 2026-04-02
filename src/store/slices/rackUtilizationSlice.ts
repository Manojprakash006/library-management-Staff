import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchRackUtilization } from '../features/rackUtilization/rackUtilizationThunks';
import { type RackUtilization } from '../features/rackUtilization/rackUtilizationService';

interface RackUtilizationState {
  racks: RackUtilization[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RackUtilizationState = {
  racks: [],
  isLoading: false,
  error: null,
};

const rackUtilizationSlice = createSlice({
  name: 'rackUtilization',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRackUtilization.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackUtilization.fulfilled, (state, action: PayloadAction<RackUtilization[]>) => {
        state.isLoading = false;
        state.racks = action.payload;
      })
      .addCase(fetchRackUtilization.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch rack utilization';
      });
  },
});

export default rackUtilizationSlice.reducer;
