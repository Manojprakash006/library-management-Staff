import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndpoints";

export interface StatCardsResponse {
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  damagedBooks: number;
  lostBooks: number;
  todayBookAdded: number;
}

const dashboardService = {
  getStatCards: async () => {
    const response = await httpClient.get(API_END_POINTS.dashboard.statCards);
    // Response structure: { message: "...", data: { totalBooks: 4, ... } }
    const stats = response.data?.data || {};
    return {
      totalBooks: stats.totalBooks || 0,
      availableBooks: stats.availableBooks || 0,
      issuedBooks: stats.issuedBooks || 0,
      damagedBooks: stats.damagedBooks || 0,
      lostBooks: stats.lostBooks || 0,
      todayBookAdded: stats.todayBookAdded || 0,
    };
  },
  getBooksAddedTodayListApi: async () => {
    const response = await httpClient.get(API_END_POINTS.dashboard.booksAddedToday);
    return response.data;
  },
  getRecentActivities: async () => {
    const response = await httpClient.get(API_END_POINTS.dashboard.recentActivities);
    return response.data;
  },
  getRackDistribution: async () => {
    const response = await httpClient.get(API_END_POINTS.dashboard.rackDistribution);
    return response.data;
  },
};

export default dashboardService;
