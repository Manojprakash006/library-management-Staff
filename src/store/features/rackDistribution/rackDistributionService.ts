import httpClient from '../../../api/httpClient';

export interface RackDistribution {
  rackNumber: string;
  location: string;
  totalBooks: number;
  available: number;
  issued: number;
  capacity: number;
  capacityPercentage?: string;
}

const fetchRackDistribution = async (): Promise<RackDistribution[]> => {
  const response = await httpClient.get('/library/members/staff-dashboard/rack-distribution');
  return response.data?.data || [];
};

const rackDistributionService = {
  fetchRackDistribution,
};

export default rackDistributionService;
