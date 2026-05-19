import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface LibraryVisit {
  _id: string;
  memberId: {
    _id: string;
    name: string;
    email: string;
    memberId: string;
  };
  timeIn: string;
  timeOut: string;
  purpose: string;
  bookIds: string[];
  notes: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const fetchTodaysVisitors = async (): Promise<LibraryVisit[]> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.todaysVisitors);
  return response.data?.data || [];
};

const fetchVisitsByDate = async (date: string): Promise<LibraryVisit[]> => {
  const response = await httpClient.get(`/library/members/library-visits/by-date?date=${date}`);
  return response.data?.data || [];
};

const checkInMember = async (data: {
  memberId: string;
  purpose?: string;
  bookId?: string;
  notes?: string;
}): Promise<any> => {
  const response = await httpClient.post('/library/members/library-visits/check-in', data);
  return response.data?.data;
};

const checkOutMember = async (data: {
  visitId: string;
  notes?: string;
}): Promise<any> => {
  const response = await httpClient.post('/library/members/library-visits/check-out', data);
  return response.data?.data;
};

const libraryVisitsService = {
  fetchTodaysVisitors,
  fetchVisitsByDate,
  checkInMember,
  checkOutMember,
};

export default libraryVisitsService;
