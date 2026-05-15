import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import booksReducer from './slices/booksSlice';
import libraryVisitsReducer from './slices/libraryVisitsSlice';
import racksReducer from './slices/racksSlice';
import rackDistributionReducer from './slices/rackDistributionSlice';
import activityLogsReducer from './slices/activityLogsSlice';
import booksByCategoryReducer from './slices/booksByCategorySlice';
import rackUtilizationReducer from './slices/rackUtilizationSlice';
import booksStatusDistributionReducer from './slices/booksStatusDistributionSlice';
import myContributionReducer from './slices/myContributionSlice';
import myProfileReducer from './slices/myProfileSlice';
import notificationsReducer from './slices/notificationsSlice';
import libraryInfoReducer from './slices/libraryInfoSlice';
import issueBooksReducer from './slices/issueBooksSlice';
import membersReducer from './slices/membersSlice';
import requestsReducer from './slices/requestsSlice';
import paymentsReducer from './slices/paymentsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    books: booksReducer,
    libraryVisits: libraryVisitsReducer,
    racks: racksReducer,
    rackDistribution: rackDistributionReducer,
    activityLogs: activityLogsReducer,
    booksByCategory: booksByCategoryReducer,
    rackUtilization: rackUtilizationReducer,
    booksStatusDistribution: booksStatusDistributionReducer,
    myContribution: myContributionReducer,
    myProfile: myProfileReducer,
    notifications: notificationsReducer,
    libraryInfo: libraryInfoReducer,
    issueBooks: issueBooksReducer,
    members: membersReducer,
    requests: requestsReducer,
    payments: paymentsReducer,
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
