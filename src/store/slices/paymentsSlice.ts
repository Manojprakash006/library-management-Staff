import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Fine } from "../features/payments/services";
import { fetchMemberFines, fetchAllSystemFines, createManualFine, payMemberFine } from "../features/payments/thunks";

interface PaymentsState {
  fines: Fine[];
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: PaymentsState = {
  fines: [],
  isLoading: false,
  error: null,
  successMessage: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const paymentsSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    clearPaymentsError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    clearFines: (state) => {
      state.fines = [];
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch All System Fines
      .addCase(fetchAllSystemFines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchAllSystemFines.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.fines = action.payload.data || action.payload || [];
        state.total = action.payload.total || (action.payload.length || 0);
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchAllSystemFines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Member Fines
      .addCase(fetchMemberFines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchMemberFines.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.fines = action.payload.data || action.payload || [];
        state.total = action.payload.total || (action.payload.length || 0);
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchMemberFines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Manual Fine
      .addCase(createManualFine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createManualFine.fulfilled, (state, action: PayloadAction<Fine>) => {
        state.isLoading = false;
        state.fines.unshift(action.payload);
        state.successMessage = "Fine created successfully";
      })
      .addCase(createManualFine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Pay Member Fine
      .addCase(payMemberFine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(payMemberFine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = "Payment processed successfully";
        const fineId = action.payload.fineId;
        const fine = state.fines.find((f: Fine) => f._id === fineId || f.id === fineId);
        if (fine) {
          fine.status = "PAID";
        }
      })
      .addCase(payMemberFine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearPaymentsError, clearSuccessMessage, clearFines, setPagination } = paymentsSlice.actions;
export { fetchMemberFines, fetchAllSystemFines, createManualFine, payMemberFine };
export default paymentsSlice.reducer;
