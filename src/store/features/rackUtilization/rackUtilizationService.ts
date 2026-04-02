import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface RackUtilization {
  rackNumber: string;
  usedCount: number;
  totalBooks: number;
  capacity: number;
}

const fetchRackUtilization = async (): Promise<RackUtilization[]> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.rackUtilization);
  return response.data?.data || [];
};

const rackUtilizationService = {
  fetchRackUtilization,
};

export default rackUtilizationService;
