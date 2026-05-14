import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchTodaysVisitors, checkInMember, checkOutMember, fetchVisitsByDate } from '../features/libraryVisits/libraryVisitsThunks';
import { type LibraryVisit } from '../features/libraryVisits/libraryVisitsService';

interface LibraryVisitsState {
  visits: LibraryVisit[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LibraryVisitsState = {
  visits: [],
  isLoading: false,
  error: null,
};

const libraryVisitsSlice = createSlice({
  name: 'libraryVisits',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchTodaysVisitors
      .addCase(fetchTodaysVisitors.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTodaysVisitors.fulfilled, (state, action: PayloadAction<LibraryVisit[]>) => {
        state.isLoading = false;
        state.visits = action.payload;
      })
      .addCase(fetchTodaysVisitors.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch today\'s visitors';
      })
      // fetchVisitsByDate
      .addCase(fetchVisitsByDate.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVisitsByDate.fulfilled, (state, action: PayloadAction<LibraryVisit[]>) => {
        state.isLoading = false;
        state.visits = action.payload;
      })
      .addCase(fetchVisitsByDate.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch visitors for selected date';
      })
      // checkInMember
      .addCase(checkInMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkInMember.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(checkInMember.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to check in member';
      })
      // checkOutMember
      .addCase(checkOutMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkOutMember.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(checkOutMember.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to check out member';
      });
  },
});

export default libraryVisitsSlice.reducer;
