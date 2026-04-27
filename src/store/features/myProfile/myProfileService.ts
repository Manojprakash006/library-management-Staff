import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface MyProfile {
  profileImage: any;
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  qualification?: string;
  department?: string;
  shift?: string;
  emergencyContact?: string;
  joinDate?: string;
  staffId: string;
  status: string;
  avatar?: string;
  totalActivities: number;
  todaysActivities: number;
  lastActive?: string;
}

const fetchMyProfile = async (): Promise<MyProfile> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.myProfile);
  return response.data?.data || null;
};

const myProfileService = {
  fetchMyProfile,
};

export default myProfileService;
