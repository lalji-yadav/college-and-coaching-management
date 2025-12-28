import apiClient from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';

apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');

  console.log("token check----->", token)
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Session expired');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
