import { createAsyncThunk } from '@reduxjs/toolkit';
import notificationsService, { type Notification } from './notificationsService';

export const fetchNotifications = createAsyncThunk<Notification[], void>(
  'notifications/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const notifications = await notificationsService.fetchNotifications();
      return notifications;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notifications');
    }
  }
);

export const fetchUnreadNotifications = createAsyncThunk<Notification[], void>(
  'notifications/fetchUnreadNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const notifications = await notificationsService.fetchUnreadNotifications();
      return notifications;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch unread notifications');
    }
  }
);

export const markNotificationAsRead = createAsyncThunk<void, string>(
  'notifications/markAsRead',
  async (id, { rejectWithValue }) => {
    try {
      await notificationsService.markAsRead(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark as read');
    }
  }
);

export const markAllNotificationsAsRead = createAsyncThunk<void, void>(
  'notifications/markAllAsRead',
  async (_, { rejectWithValue }) => {
    try {
      await notificationsService.markAllAsRead();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark all as read');
    }
  }
);
