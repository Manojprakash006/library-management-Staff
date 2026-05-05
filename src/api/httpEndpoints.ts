export const API_END_POINTS = {
  auth: {
    login: "/library/members/staff/login",
    logout: "/library/members/staff/logout",
  },

  dashboard: {
    statCards: "/library/members/staff-dashboard/stats",
    booksAddedToday: "/library/members/staff-dashboard/books-added-today-list",
    // recentActivities: "/library/members/staff-dashboard/recent-activities",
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
  },

  issueBooks: {
    getAll: "/library/issues/issue-books",
    getById: "/library/issues/issue-books/:id",
    create: "/library/issues/issue-books",
    update: "/library/issues/issue-books/:id",
    return: "/library/issues/issue-books/:id/return",
    delete: "/library/issues/issue-books/:id",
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
  }
};
