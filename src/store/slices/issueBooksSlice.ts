import { createSlice } from '@reduxjs/toolkit';
import { fetchAllIssues, returnBookIssue, fetchActiveIssueByBookId } from '../features/issueBooks/issueBooksThunks';

interface IssueBooksState {
  issues: any[];
  activeIssueForBook: any | null;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: IssueBooksState = {
  issues: [],
  activeIssueForBook: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
};

const issueBooksSlice = createSlice({
  name: 'issueBooks',
  initialState,
  reducers: {
    clearActiveIssue: (state) => {
      state.activeIssueForBook = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllIssues.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllIssues.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issues = action.payload.data || action.payload;
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchAllIssues.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(returnBookIssue.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(returnBookIssue.fulfilled, (state) => {
        state.isLoading = false;
        state.activeIssueForBook = null;
      })
      .addCase(returnBookIssue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchActiveIssueByBookId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchActiveIssueByBookId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.activeIssueForBook = action.payload;
      })
      .addCase(fetchActiveIssueByBookId.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearActiveIssue } = issueBooksSlice.actions;
export default issueBooksSlice.reducer;
