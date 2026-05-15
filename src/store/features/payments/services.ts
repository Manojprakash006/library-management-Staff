import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndpoints";

export interface Fine {
  _id?: string;
  id?: string;
  memberId: string;
  memberName?: string;
  memberEmail?: string;
  memberPhone?: string;
  issueId?: string;
  bookId?: string;
  reason: string;
  amount: number;
  status: "pending" | "paid" | "UNPAID" | "PAID";
  paymentMethod?: string;
  referenceId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateFineData {
  memberId: string;
  bookId?: string;
  issueId?: string;
  amount: number;
  reason: string;
}

export interface PayFineData {
  paymentMethod: "CASH" | "UPI" | "CARD";
  referenceId?: string;
}

export const getMemberFines = async (memberId: string, params?: any): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.payment.getall.replace(":memberId", memberId), params);
  return response.data;
};

export const getAllSystemFines = async (params?: any): Promise<any> => {
  const response = await httpClient.get(API_END_POINTS.payment.getAll, params);
  return response.data;
};

export const createFine = async (data: CreateFineData): Promise<Fine> => {
  const response = await httpClient.post(API_END_POINTS.payment.lostdamage, data);
  return response.data?.data || response.data;
};

export const payFine = async (fineId: string, data: PayFineData): Promise<void> => {
  await httpClient.post(API_END_POINTS.payment.cashpayment.replace(":id", fineId), data);
};
