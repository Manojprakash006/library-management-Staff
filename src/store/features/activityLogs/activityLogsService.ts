import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface ActivityLog {
  _id: string;
  id?: string;
  title: string;
  description: string;
  time: string;
  referenceId: string;
  actionType?: string;
  createdAt?: string;
}

export interface LastActivity {
  action: string;
  date: string;
  description: string;
  referenceId: string;
}

export interface ActivitySummary {
  totalActivitiesBooksAdded: number;
  todaysActivitiesBooksAdded: number;
  recentActivities: LastActivity[];
}

const fetchMyActivityLogs = async (): Promise<ActivitySummary> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.myActivityLogs);
  console.log('API Response:', response);
  console.log('Response data:', response.data);
  console.log('Response data.data:', response.data?.data);
  return response.data?.data || { totalActivitiesBooksAdded: 0, todaysActivitiesBooksAdded: 0, recentActivities: [] };
};

const activityLogsService = {
  fetchMyActivityLogs,
};

export default activityLogsService;
