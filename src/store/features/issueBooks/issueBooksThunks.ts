import { createAsyncThunk } from '@reduxjs/toolkit';
import issueBooksService from './issueBooksService';

export const fetchAllIssues = createAsyncThunk(
  'issueBooks/fetchAllIssues',
  async (params: any, { rejectWithValue }) => {
    try {
      return await issueBooksService.fetchAllIssues(params);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch issues');
    }
  }
);

export const returnBookIssue = createAsyncThunk(
  'issueBooks/returnBookIssue',
  async ({ id, data }: { id: string; data?: any }, { rejectWithValue }) => {
    try {
      return await issueBooksService.returnIssue(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to return book');
    }
  }
);

export const fetchActiveIssueByBookId = createAsyncThunk(
  'issueBooks/fetchActiveIssueByBookId',
  async (bookId: string, { rejectWithValue }) => {
    try {
      return await issueBooksService.fetchIssueByBookId(bookId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch issue for book');
    }
  }
);
