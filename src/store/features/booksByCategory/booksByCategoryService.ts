import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface BookCategory {
  category: string;
  count: number;
}

const fetchBooksByCategory = async (): Promise<BookCategory[]> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.booksByCategory);
  // The API returns { message: '...', data: [{ category: '...', count: 1 }, ...] }
  return response.data?.data || [];
};

const booksByCategoryService = {
  fetchBooksByCategory,
};

export default booksByCategoryService;
