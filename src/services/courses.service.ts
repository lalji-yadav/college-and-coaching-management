import apiClient from '../api/interceptors';
import { ENDPOINTS } from '../api/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const createOfflineCourseData = async (courseName: any, courseDuration: any, totalFee: any,
    oneTimePaymentFee: any, courseTotalTest: any,courseIsActive:any) => {
    try {
        
        const payload = {
            courseName: courseName.trim(),
            courseDuration: Number(courseDuration),
            totalFee: Number(totalFee),
            oneTimePaymentFee: Number(oneTimePaymentFee),
            courseTotalTest: Number(courseTotalTest),
            courseIsActive: Boolean(courseIsActive),
        };

        console.log("payload--->", payload)
    
        const response = await apiClient.post(ENDPOINTS.CREATE_OFFLINE_COURSE, payload);
        console.log('response.data', response.data)

        return response.data; // Return response data
    } catch (error: any) {
        // Handle and rethrow error for screen-level handling
        console.error('createOfflineCourseData:', error?.response?.data || error.message);
        throw error;
    }
};

export const getAllOfflineCoursesData = async() =>{

    try {

        const getAllOfflineCourses = await apiClient.get(ENDPOINTS.getAllOfflineCourses);

        console.log('data------>', getAllOfflineCourses.data)
        
    } catch (error) {

        return error
        
    }

}

export const createOnlineCourseData = async (courseName: any, courseType: any, courseDescription: any, courseDuration: any,
    coursePrice: any, courseIsActive: any) => {
    try {
        // Request body payload

        const payload = {
            name: courseName.trim(),
            type: courseType.trim().toLowerCase(), // remove spaces + normalize
            description: courseDescription.trim(),
            price: Number(coursePrice),
            durationInDays: Number(courseDuration),
            isActive: Boolean(courseIsActive),
        };

        console.log("payload--->", payload)
        // Send POST request
        const response = await apiClient.post(ENDPOINTS.CREATE_COURSE, payload);
        console.log('response.data', response.data)

        return response.data; // Return response data
    } catch (error: any) {
        // Handle and rethrow error for screen-level handling
        console.error('createOfflineCourseData:', error?.response?.data || error.message);
        throw error;
    }
};


