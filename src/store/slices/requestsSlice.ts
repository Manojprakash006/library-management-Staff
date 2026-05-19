import { createSlice } from '@reduxjs/toolkit';
import {
  fetchAllRequests,
  fetchRequestById,
  fetchPendingRequestsCount,
  addRequest,
  editRequest,
  removeRequest,
  approveBookRequest,
  rejectBookRequest,
} from '../../features/Requests/thunks/index';

interface BookRequest {
  _id: string;
  requestId?: string;
  bookId: string | { _id: string; title: string; author?: string };
  memberId: string | { _id: string; name: string; email?: string; phone?: string };
  book?: { title: string; author?: string };
  member?: { name: string; email?: string; phone?: string };
  status: 'Pending' | 'Approved' | 'Rejected';
  requestDate?: string;
  requestedOn?: string;
  approvedDate?: string;
  rejectedDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface RequestsState {
  requests: BookRequest[];
  selectedRequest: BookRequest | null;
  pendingCount: number;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: RequestsState = {
  requests: [],
  selectedRequest: null,
  pendingCount: 0,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    clearRequestsError: (state) => {
      state.error = null;
    },
    clearSelectedRequest: (state) => {
      state.selectedRequest = null;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Requests
      .addCase(fetchAllRequests.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload.data || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchAllRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Request By Id
      .addCase(fetchRequestById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRequestById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedRequest = action.payload;
      })
      .addCase(fetchRequestById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Pending Count
      .addCase(fetchPendingRequestsCount.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPendingRequestsCount.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pendingCount = action.payload?.count ?? action.payload ?? 0;
      })
      .addCase(fetchPendingRequestsCount.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Add Request
      .addCase(addRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        const newRequest = action.payload.data || action.payload;
        state.requests.unshift(newRequest);
      })
      .addCase(addRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Edit Request
      .addCase(editRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(editRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        const updatedRequest = action.payload.data || action.payload;
        const index = state.requests.findIndex((r) => r._id === updatedRequest._id);
        if (index !== -1) {
          state.requests[index] = updatedRequest;
        }
      })
      .addCase(editRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Remove Request
      .addCase(removeRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = state.requests.filter((r) => r._id !== action.payload);
      })
      .addCase(removeRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Approve Request
      .addCase(approveBookRequest.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        // Optimistic update
        const id = action.meta.arg;
        const index = state.requests.findIndex((r) => r._id === id);
        if (index !== -1) {
          state.requests[index].status = 'Approved';
          state.pendingCount = Math.max(0, state.pendingCount - 1);
        }
      })
      .addCase(approveBookRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        const updatedRequest = action.payload.data || action.payload;
        const index = state.requests.findIndex((r) => r._id === updatedRequest._id);
        if (index !== -1) {
          state.requests[index] = updatedRequest;
        }
      })
      .addCase(approveBookRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        // Revert optimistic update if needed (or just let the next fetch fix it)
        // For simplicity, we just show the error.
      })
      // Reject Request
      .addCase(rejectBookRequest.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        // Optimistic update
        const id = action.meta.arg;
        const index = state.requests.findIndex((r) => r._id === id);
        if (index !== -1) {
          state.requests[index].status = 'Rejected';
          state.pendingCount = Math.max(0, state.pendingCount - 1);
        }
      })
      .addCase(rejectBookRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        const updatedRequest = action.payload.data || action.payload;
        const index = state.requests.findIndex((r) => r._id === updatedRequest._id);
        if (index !== -1) {
          state.requests[index] = updatedRequest;
        }
      })
      .addCase(rejectBookRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchAllRequests,
  fetchRequestById,
  fetchPendingRequestsCount,
  addRequest,
  editRequest,
  removeRequest,
  approveBookRequest,
  rejectBookRequest,
} from '../../features/Requests/thunks/index';

export const { clearRequestsError, clearSelectedRequest, setPagination } = requestsSlice.actions;
export default requestsSlice.reducer;
