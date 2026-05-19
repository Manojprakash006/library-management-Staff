/* eslint-disable @typescript-eslint/no-explicit-any */
import httpClient from "./httpClient";
import { API_END_POINTS } from "./httpEndpoints";

class Client {
  staff = {
    auth: {
      login: (data: any) => httpClient.post(API_END_POINTS.auth.login, data),
      logout: () => httpClient.post(API_END_POINTS.auth.logout, {}),
    },

    dashboard: {
      statCards: () => httpClient.get(API_END_POINTS.dashboard.statCards),
      booksAddedToday: () => httpClient.get(API_END_POINTS.dashboard.booksAddedToday),
      recentActivities: () => httpClient.get(API_END_POINTS.dashboard.recentActivities),
      rackDistribution: () => httpClient.get(API_END_POINTS.dashboard.rackDistribution),
      createBook: (data: any) => httpClient.post(API_END_POINTS.dashboard.books, data),
      myActivityLogs: () => httpClient.get(API_END_POINTS.dashboard.myActivityLogs),
      myProfile: () => httpClient.get(API_END_POINTS.dashboard.myProfile),
      myContribution: () => httpClient.get(API_END_POINTS.dashboard.myContribution),
      booksByCategory: () => httpClient.get(API_END_POINTS.dashboard.booksByCategory),
      rackUtilization: () => httpClient.get(API_END_POINTS.dashboard.rackUtilization),
      booksStatusDistribution: () => httpClient.get(API_END_POINTS.dashboard.booksStatusDistribution),
    },

    books: {
      getAll: () => httpClient.get(API_END_POINTS.books.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.books.getById.replace(":id", id)),
      search: (query: string) => httpClient.get(`${API_END_POINTS.books.search}?q=${query}`),
      getByCategory: (category: string) => httpClient.get(API_END_POINTS.books.getByCategory.replace(":category", category)),
      create: (data: any) => httpClient.post(API_END_POINTS.books.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.books.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.books.delete.replace(":id", id)),
      getReviews: (bookId: string) => httpClient.get(API_END_POINTS.books.getReviews.replace(":bookId", bookId)),
    },
    
    members: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.members.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.members.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.members.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.members.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.members.delete.replace(":id", id)),
    },

    issueBooks: {
      getAll: () => httpClient.get(API_END_POINTS.issueBooks.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.issueBooks.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.issueBooks.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.issueBooks.update.replace(":id", id), data),
      return: (id: string, data: any = {}) => httpClient.update(API_END_POINTS.issueBooks.return.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.issueBooks.delete.replace(":id", id)),
    },

    racks: {
      getAll: () => httpClient.get(API_END_POINTS.racks.getAll),
      getByNumber: (rackNumber: string) => httpClient.get(API_END_POINTS.racks.getByNumber.replace(":rackNumber", rackNumber)),
    },

    notifications: {
      subscribePush: (subscription: any) => httpClient.post(API_END_POINTS.Notifications.subscribePush, subscription),
    },
    
    bookRequests: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.bookRequests.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.bookRequests.getById.replace(":id", id)),
      getPending: () => httpClient.get(API_END_POINTS.bookRequests.getPending),
      create: (data: any) => httpClient.post(API_END_POINTS.bookRequests.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.bookRequests.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.bookRequests.delete.replace(":id", id)),
      approve: (id: string) => httpClient.update(API_END_POINTS.bookRequests.approve.replace(":id", id), {}),
      reject: (id: string) => httpClient.update(API_END_POINTS.bookRequests.reject.replace(":id", id), {}),
    },

    payment: {
      getMemberFines: (memberId: string, params?: any) => httpClient.get(API_END_POINTS.payment.getall.replace(":memberId", memberId), params),
      getAllFines: (params?: any) => httpClient.get(API_END_POINTS.payment.getAll, params),
      createFine: (data: any) => httpClient.post(API_END_POINTS.payment.lostdamage, data),
      payFine: (id: string, data: any) => httpClient.post(API_END_POINTS.payment.cashpayment.replace(":id", id), data),
    },
  };
}

export default new Client();
