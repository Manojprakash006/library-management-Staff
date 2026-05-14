import { createSlice } from '@reduxjs/toolkit';
import { fetchMembers, addMember, editMember, removeMember } from '../features/members/membersThunks';

interface MembersState {
  members: any[];
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: MembersState = {
  members: [],
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.members = action.payload.data || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(addMember.fulfilled, (state, action) => {
        state.members.unshift(action.payload.data);
        state.total += 1;
      })
      .addCase(editMember.fulfilled, (state, action) => {
        const index = state.members.findIndex((m) => m._id === action.payload.data._id);
        if (index !== -1) {
          state.members[index] = action.payload.data;
        }
      })
      .addCase(removeMember.fulfilled, (state, action) => {
        state.members = state.members.filter((m) => m._id !== action.meta.arg);
        state.total -= 1;
      });
  },
});

export default membersSlice.reducer;
