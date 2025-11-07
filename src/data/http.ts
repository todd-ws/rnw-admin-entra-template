
import axios from 'axios';
import { getToken } from './token';

export const http = axios.create({
  baseURL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000
});

http.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});
