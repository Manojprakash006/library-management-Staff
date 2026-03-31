import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchRacks, fetchRackByNumber } from '../features/racks/racksThunks';
import { type Rack } from '../features/racks/racksService';

interface RacksState {
  racks: Rack[];
  selectedRack: Rack | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: RacksState = {
  racks: [],
  selectedRack: null,
  isLoading: false,
  error: null,
};

const racksSlice = createSlice({
  name: 'racks',
  initialState,
  reducers: {
    clearSelectedRack: (state) => {
      state.selectedRack = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchRacks
      .addCase(fetchRacks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRacks.fulfilled, (state, action: PayloadAction<Rack[]>) => {
        state.isLoading = false;
        state.racks = action.payload;
      })
      .addCase(fetchRacks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch racks';
      })
      // fetchRackByNumber
      .addCase(fetchRackByNumber.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackByNumber.fulfilled, (state, action: PayloadAction<Rack>) => {
        state.isLoading = false;
        state.selectedRack = action.payload;
      })
      .addCase(fetchRackByNumber.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch rack details';
      });
  },
});

export const { clearSelectedRack } = racksSlice.actions;
export default racksSlice.reducer;
