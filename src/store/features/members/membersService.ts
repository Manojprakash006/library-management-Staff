import httpClient from '../../../api/httpClient';
import { API_END_POINTS } from '../../../api/httpEndpoints';

const getMembers = async (params: any = {}): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.members.getAll, params);
  return response.data;
};

const getMemberById = async (id: string): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.members.getById.replace(':id', id));
  return response.data;
};

const createMember = async (data: any): Promise<any> => {
  const response = await httpClient.post(API_END_POINTS.members.create, data);
  return response.data;
};

const updateMember = async (id: string, data: any): Promise<any> => {
  const response = await httpClient.update(API_END_POINTS.members.update.replace(':id', id), data);
  return response.data;
};

const deleteMember = async (id: string): Promise<any> => {
  const response = await httpClient.delete(API_END_POINTS.members.delete.replace(':id', id));
  return response.data;
};

const membersService = {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
};

export default membersService;
