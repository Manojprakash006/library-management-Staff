import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchMyProfile } from '../features/myProfile/myProfileThunks';
import { type MyProfile } from '../features/myProfile/myProfileService';

interface MyProfileState {
  profile: MyProfile | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MyProfileState = {
  profile: null,
  isLoading: false,
  error: null,
};

const myProfileSlice = createSlice({
  name: 'myProfile',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyProfile.fulfilled, (state, action: PayloadAction<MyProfile>) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(fetchMyProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch profile';
      });
  },
});

export default myProfileSlice.reducer;
