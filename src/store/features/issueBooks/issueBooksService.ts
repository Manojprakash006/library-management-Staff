import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

const fetchAllIssues = async (params: any = {}): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.issueBooks.getAll, params);
  return response.data;
};

const returnIssue = async (id: string, data: any = {}): Promise<any> => {
  const response = await httpClient.update(API_END_POINTS.issueBooks.return.replace(":id", id), data);
  return response.data;
};

const fetchIssueByBookId = async (bookId: string): Promise<any> => {
  // We need to find the active issue for this book
  // The backend might not have a specific endpoint for this, so we might need to filter getAll
  const response = await httpClient.get(API_END_POINTS.issueBooks.getAll, { status: 'Active' });
  const issues = response.data?.data || [];
  return issues.find((issue: any) => 
    (typeof issue.bookId === 'string' ? issue.bookId === bookId : issue.bookId?._id === bookId)
  );
};

const issueBooksService = {
  fetchAllIssues,
  returnIssue,
  fetchIssueByBookId
};

export default issueBooksService;
