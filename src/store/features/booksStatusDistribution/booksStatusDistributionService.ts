import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface BooksStatusDistribution {
  available: number;
  issued: number;
}

const fetchBooksStatusDistribution = async (): Promise<BooksStatusDistribution> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.booksStatusDistribution);
  return response.data?.data || { available: 0, issued: 0 };
};

const booksStatusDistributionService = {
  fetchBooksStatusDistribution,
};

export default booksStatusDistributionService;
