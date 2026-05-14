import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllRequests,
  getRequestById,
  getPendingRequestsCount,
  createRequest,
  updateRequest,
  deleteRequest,
  approveRequest,
  rejectRequest,
} from '../services';

export const fetchAllRequests = createAsyncThunk(
  'requests/fetchAll',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const response = await getAllRequests(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests');
    }
  }
);

export const fetchRequestById = createAsyncThunk(
  'requests/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await getRequestById(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch request');
    }
  }
);

export const fetchPendingRequestsCount = createAsyncThunk(
  'requests/fetchPendingCount',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPendingRequestsCount();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pending count');
    }
  }
);

export const addRequest = createAsyncThunk(
  'requests/add',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await createRequest(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create request');
    }
  }
);

export const editRequest = createAsyncThunk(
  'requests/edit',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await updateRequest(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update request');
    }
  }
);

export const removeRequest = createAsyncThunk(
  'requests/remove',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteRequest(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete request');
    }
  }
);

export const approveBookRequest = createAsyncThunk(
  'requests/approve',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await approveRequest(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to approve request');
    }
  }
);

export const rejectBookRequest = createAsyncThunk(
  'requests/reject',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await rejectRequest(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reject request');
    }
  }
);
