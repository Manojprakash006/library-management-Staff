export type IssueRecord = {
  id: string;
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
  status: string;
};

export type CurrentIssue = {
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
};

export const BookType = {
  ISSUE_BOOK: 'Issue Book',
  REFERENCE_BOOK: 'Reference Book',
} as const;
export type BookType = typeof BookType[keyof typeof BookType];

export const BookCondition = {
  NEW: 'New',
  GOOD: 'Good',
  FAIR: 'Fair',
  POOR: 'Poor',
  DAMAGED: 'Damaged',
} as const;
export type BookCondition = typeof BookCondition[keyof typeof BookCondition];

export const BookStatus = {
  AVAILABLE: 'Available',
  ISSUED: 'Issued',
  MAINTENANCE: 'Maintenance',
  LOST: 'Lost',
  DAMAGED: 'Damaged',
  RESERVED: 'Reserved',
} as const;
export type BookStatus = typeof BookStatus[keyof typeof BookStatus];

export type Book = {
  _id: string;
  bookId?: string;
  title: string;
  author: string;
  isbn?: string;
  category: string;
  publisher?: string;
  publishYear?: number;
  edition?: string;
  language?: string;
  pages?: number;
  price?: number;
  rack?: string;
  rackNumber?: string;
  shelfNumber?: string;
  location?: string;
  bookType?: BookType;
  condition?: BookCondition;
  status: BookStatus;
  description?: string;
  quantity?: number;
  damagedQuantity?: number;
  lostQuantity?: number;
  rating?: number;
  coverUrl?: string;
  dateAdded?: string;
  createdAt?: string;
  currentIssue?: CurrentIssue;
  issueHistory?: IssueRecord[];
  totalReviews?: number;
};

export type Member = {
  _id: string;
  memberId?: string;
  name: string;
  fullName?: string;
  email: string;
  phone?: string;
  phoneNumber?: string;
  address?: string;
  joined?: string;
  memberSince?: string;
  membershipDate?: string;
  createdAt?: string;
  status?: string;
  isActive?: boolean;
  issuedBooks?: any[];
  borrowingHistory?: any[];
  activeBookIds?: string[];
  currentlyBorrowed?: number;
  totalBorrowingHistory?: number;
  booksHeld?: number;
  booksAtHome?: number;
  readingInsideLibrary?: number;
  totalFines?: number;
  paidFines?: number;
  fineHistory?: any[];
};

export type Staff = {
  _id: string;
  staffId?: string;
  name: string;
  fullName?: string;
  email: string;
  phone?: string;
  phoneNumber?: string;
  shift?: string;
  department?: string;
  role?: string;
  joinDate?: string;
  createdAt?: string;
  lastActive?: string;
  status?: string;
  isActive?: boolean;
};
