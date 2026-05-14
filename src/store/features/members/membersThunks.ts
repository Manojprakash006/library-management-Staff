import { createAsyncThunk } from '@reduxjs/toolkit';
import membersService from './membersService';

export const fetchMembers = createAsyncThunk(
  'members/fetchMembers',
  async (params: any, { rejectWithValue }) => {
    try {
      return await membersService.getMembers(params);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members');
    }
  }
);

export const addMember = createAsyncThunk(
  'members/addMember',
  async (data: any, { rejectWithValue }) => {
    try {
      return await membersService.createMember(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add member');
    }
  }
);

export const editMember = createAsyncThunk(
  'members/editMember',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      return await membersService.updateMember(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update member');
    }
  }
);

export const removeMember = createAsyncThunk(
  'members/removeMember',
  async (id: string, { rejectWithValue }) => {
    try {
      return await membersService.deleteMember(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete member');
    }
  }
);
