import apiClient from '../api/interceptors';
import { ENDPOINTS } from '../api/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';

// export const register = (data: any) =>
//   apiClient.post(ENDPOINTS.REGISTER, data);

export const login = async (email: string, password: string) => {
  try {
    // Request body payload
    const payload = { email, password };
    console.log("payload--->", payload)
    // Send POST request
    const response = await apiClient.post(ENDPOINTS.LOGIN, payload);
    // You can also save token here if you want
    await AsyncStorage.setItem('token', response.data.access_token);

    console.log('response.data', response.data)

    return response.data; // Return response data
  } catch (error: any) {
    // Handle and rethrow error for screen-level handling
    console.error('Login API error:', error?.response?.data || error.message);
    throw error;
  }
};

