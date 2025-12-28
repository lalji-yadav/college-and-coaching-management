import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://10.115.90.50:3000/api',
  timeout: 10000,
});

export default apiClient;

// http://localhost:3000/api/admin/login  10.115.90.50
