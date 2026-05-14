import api from '../../../api';

export const getAllRequests = async (params?: any) => {
  try {
    const response = await api.staff.bookRequests.getAll(params);
    return response.data;
  } catch (error) {
    console.error('Error fetching requests:', error);
    throw error;
  }
};

export const getRequestById = async (id: string) => {
  try {
    const response = await api.staff.bookRequests.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching request:', error);
    throw error;
  }
};

export const getPendingRequestsCount = async () => {
  try {
    const response = await api.staff.bookRequests.getPending();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching pending count:', error);
    throw error;
  }
};

export const createRequest = async (data: any) => {
  try {
    const response = await api.staff.bookRequests.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating request:', error);
    throw error;
  }
};

export const updateRequest = async (id: string, data: any) => {
  try {
    const response = await api.staff.bookRequests.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating request:', error);
    throw error;
  }
};

export const deleteRequest = async (id: string) => {
  try {
    const response = await api.staff.bookRequests.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting request:', error);
    throw error;
  }
};

export const approveRequest = async (id: string) => {
  try {
    const response = await api.staff.bookRequests.approve(id);
    return response.data;
  } catch (error) {
    console.error('Error approving request:', error);
    throw error;
  }
};

export const rejectRequest = async (id: string) => {
  try {
    const response = await api.staff.bookRequests.reject(id);
    return response.data;
  } catch (error) {
    console.error('Error rejecting request:', error);
    throw error;
  }
};
