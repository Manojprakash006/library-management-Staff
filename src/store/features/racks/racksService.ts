import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

export interface ShelfInfo {
  shelfNumber: string;
  totalBooks: number;
  totalQuantity: number;
  capacity: number;
}

export interface Rack {
  rackNumber: string;
  location: string;
  totalBooks: number;
  totalQuantity: number;
  available: number;
  issued: number;
  capacity: number;
  capacityPercentage?: string;
  books?: any[];
  recentBooks?: any[];
  booksByCategory?: Record<string, any[]>;
  shelves?: Record<string, ShelfInfo>;
}

const fetchRacks = async (): Promise<Rack[]> => {
  const response = await httpClient.get(API_END_POINTS.racks.getAll);
  return response.data?.data || [];
};

const fetchRackByNumber = async (rackNumber: string): Promise<Rack> => {
  const url = API_END_POINTS.racks.getByNumber.replace(':rackNumber', rackNumber);
  const response = await httpClient.get(url);
  return response.data?.data;
};

const racksService = {
  fetchRacks,
  fetchRackByNumber,
};

export default racksService;
