import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_PUBLIC_API_URL || import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const fetchLibraryInfo = createAsyncThunk(
  'libraryInfo/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/library/members/contact/info`);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch library info');
    }
  }
);

interface LibraryInfo {
  libraryName: string;
  address: string;
  phone: string;
  email: string;
}

interface LibraryInfoState {
  info: LibraryInfo | null;
  isLoading: boolean;
}

const initialState: LibraryInfoState = {
  info: null,
  isLoading: false,
};

const libraryInfoSlice = createSlice({
  name: 'libraryInfo',
  initialState,
  reducers: {
    setLibraryInfo: (state, action) => {
      state.info = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLibraryInfo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchLibraryInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.info = action.payload;
      })
      .addCase(fetchLibraryInfo.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setLibraryInfo } = libraryInfoSlice.actions;
export default libraryInfoSlice.reducer;
