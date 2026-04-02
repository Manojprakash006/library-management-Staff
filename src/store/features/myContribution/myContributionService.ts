import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface MyContribution {
  totalActivities: number;
  todaysActivities: number;
}

const fetchMyContribution = async (): Promise<MyContribution> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.myContribution);
  return response.data?.data || { totalActivities: 0, todaysActivities: 0 };
};

const myContributionService = {
  fetchMyContribution,
};

export default myContributionService;
