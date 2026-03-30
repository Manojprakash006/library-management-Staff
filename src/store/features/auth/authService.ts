import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndpoints";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await httpClient.post(API_END_POINTS.auth.login, credentials);
    return response.data;
  },
  logout: async () => {
    const response = await httpClient.post(API_END_POINTS.auth.logout, {});
    return response.data;
  }
};

export default authService;
