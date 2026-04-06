import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
  updatedAt?: string;
}

const fetchNotifications = async (): Promise<Notification[]> => {
  const response = await httpClient.get(API_END_POINTS.Notifications.get);
  return response.data?.data || [];
};

const fetchUnreadNotifications = async (): Promise<Notification[]> => {
  const response = await httpClient.get(API_END_POINTS.Notifications.getAll);
  return response.data?.data || [];
};

const markAsRead = async (id: string): Promise<void> => {
  const url = API_END_POINTS.Notifications.Read.replace(':id', id);
  await httpClient.post(url, {});
};

const markAllAsRead = async (): Promise<void> => {
  await httpClient.post(API_END_POINTS.Notifications.markallread, {});
};

const notificationsService = {
  fetchNotifications,
  fetchUnreadNotifications,
  markAsRead,
  markAllAsRead,
};

export default notificationsService;
