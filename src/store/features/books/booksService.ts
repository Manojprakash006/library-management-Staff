import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface Book {
  _id: string;
  bookId: string;
  isbn?: string;
  title: string;
  author: string;
  category: string;
  rackNumber: string;
  shelfNumber?: string;
  publisher?: string;
  publishYear?: number;
  edition?: string;
  language?: string;
  pages?: number;
  price?: number;
  bookType?: string;
  condition?: string;
  status: string;
  description?: string;
  quantity?: number;
  damagedQuantity?: number;
  lostQuantity?: number;
  available?: number;
  coverUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

const fetchBooks = async (params: any = {}): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.books.getAll, params);
  return response.data;
};

const fetchBooksAddedToday = async (): Promise<Book[]> => {
  const response = await httpClient.get(API_END_POINTS.dashboard.booksAddedToday);
  return response.data?.data || [];
};

const fetchCategories = async (): Promise<string[]> => {
  const response = await httpClient.get(API_END_POINTS.books.categories);
  return response.data?.data || [];
};

const fetchBookCopies = async (id: string) => {
  const response = await httpClient.get(API_END_POINTS.books.getCopies.replace(':id', id));
  return response.data?.data || response.data;
};

const booksService = {
  fetchBooks,
  fetchBooksAddedToday,
  fetchCategories,
  fetchBookCopies,
};

export default booksService;
