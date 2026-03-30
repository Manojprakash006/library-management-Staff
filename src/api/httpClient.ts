/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

const backEndUrl: string = import.meta.env?.VITE_PUBLIC_API_URL || 'http://localhost:3000';

const Axios = axios.create({
  baseURL: backEndUrl,
  timeout: 50000,
  headers: {
    'Content-Type': 'application/json',
  },
});

Axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('staffToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`; 
  }
  return config;
});

Axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error?.response &&
      error?.response?.status === 401 &&
      error?.response?.data?.status === 'session_expired'
    ) {
      localStorage.removeItem('authToken');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

class HttpClient {
  async get(url: string, params?: any) {
    const response = await Axios.get(url, {
      params: params,
      headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
      },
    });
    return response;
  }

  async post(url: string, data: any) {
    const response = await Axios.post(url, data);
    return response;
  }

  async update(url: string, data?: any, params?: any) {
    const response = await Axios.put(url, data, {
      params: params,
    });
    return response?.data;
  }

  async patch(url: string, data?: any, params?: any) {
    const response = await Axios.patch(url, data, {
      params: params,
    });
    return response?.data;
  }

  async delete(url: string) {
    const response = await Axios.delete(url);
    return response?.data;
  }

  async fileGet(url: string) {
    const response = await Axios.get(url, {
      responseType: 'blob',
    });
    return response;
  }

  async uploadFile(url: string, formData: FormData) {
    const response = await Axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response?.data;
  }

  async getFileBlob(url: string) {
    if (url.startsWith('blob:')) {
      try {
        const response = await fetch(url);
        return await response.blob();
      } catch (error) {
        console.error('Error fetching blob:', error);
        throw error;
      }
    }
    return this.fileGet(url);
  }
}

export default new HttpClient();
