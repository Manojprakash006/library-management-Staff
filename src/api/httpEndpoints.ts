export const API_END_POINTS = {
  auth: {
    login: "/library/members/staff/login",
    logout: "/library/members/staff/logout",
  },

  dashboard: {
    statCards: "/library/members/staff-dashboard/stats",
    booksAddedToday: "/library/members/staff-dashboard/books-added-today-list",
    recentActivities: "/library/members/staff-dashboard/recent-activities",
    rackDistribution: "/library/members/staff-dashboard/rack-distribution",
    books: "/library/members/staff-dashboard/books",
    myActivityLogs: "/library/members/staff-dashboard/my-activity-summary",
    myProfile: "/library/members/staff-dashboard/my-profile",
    myContribution: "/library/members/staff-dashboard/my-contribution",
    booksByCategory: "/library/members/staff-dashboard/books-by-category",
    rackUtilization: "/library/members/staff-dashboard/rack-utilization",
    booksStatusDistribution: "/library/members/staff-dashboard/books-status-distribution",
    todaysVisitors: "/library/members/staff-dashboard/todays-visitors",
    todaysIssues: "/library/members/staff-dashboard/todays-issues",
  },

  books: {
    getAll: "/library/books/books",
    getById: "/library/books/books/:id",
    search: "/library/books/books/search",
    getByCategory: "/library/books/books/category/:category",
    create: "/library/books/books",
    update: "/library/books/books/:id",
    delete: "/library/books/books/:id",
    getReviews: "/library/books/books/reviews/:bookId",
    categories: "/library/books/books/categories/all",
    getCopies: "/library/books/books/:id/copies",
  },

  members: {
    getAll: "/library/members/members",
    getById: "/library/members/members/:id",
    create: "/library/members/members",
    update: "/library/members/members/:id",
    delete: "/library/members/members/:id",
  },

  issueBooks: {
    getAll: "/library/issues/issues",
    getById: "/library/issues/issues/:id",
    create: "/library/issues/issues",
    update: "/library/issues/issues/:id",
    return: "/library/issues/issues/:id/return",
    delete: "/library/issues/issues/:id",
  },
  
  bookRequests: {
    getAll: "/library/requests/requests",
    getById: "/library/requests/requests/:id",
    getPending: "/library/requests/requests/count/pending",
    create: "/library/requests/requests",
    update: "/library/requests/requests/:id",
    delete: "/library/requests/requests/:id",
    approve: "/library/requests/requests/:id/approve",
    reject: "/library/requests/requests/:id/reject",
  },

  racks: {
    getAll: "/library/books/racks",
    getByNumber: "/library/books/racks/:rackNumber",
  },

  Notifications: {
    getAll: "/library/members/notifications/member/unread",
    get: "/library/members/notifications/member/my-notifications",
    Read: "/library/members/notifications/:id/read",
    markallread: "/library/members/notifications/mark-all-read",
    subscribePush: "/library/members/notifications/subscribe-push",
  },

  payment: {
    lostdamage: "/library/payments/fines/create",
    cashpayment: "/library/payments/fines/:id/pay",
    getall: "/library/payments/fines/member/:memberId",
    getAll: "/library/payments/fines",
    update: "/library/payments/fines/:id/update",
    delete: "/library/payments/fines/:id/delete",
  }
};
