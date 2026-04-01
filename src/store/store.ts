import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import booksReducer from './slices/booksSlice';
import libraryVisitsReducer from './slices/libraryVisitsSlice';
import racksReducer from './slices/racksSlice';
import rackDistributionReducer from './slices/rackDistributionSlice';
import activityLogsReducer from './slices/activityLogsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    books: booksReducer,
    libraryVisits: libraryVisitsReducer,
    racks: racksReducer,
    rackDistribution: rackDistributionReducer,
    activityLogs: activityLogsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
