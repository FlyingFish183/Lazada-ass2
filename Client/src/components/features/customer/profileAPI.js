// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import axios from "axios";

// Base API URL
const BASE_URL = "http://localhost:5000";

// Update Profile API
export const updateProfileAPI = async (profileData) => {
  try {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    
    if (!token) {
      throw new Error("No authentication token found");
    }

    // Check if profileData is FormData
    const isFormData = profileData instanceof FormData;
    
    if (isFormData) {
      console.log('API sending FormData with image file');
      // Don't stringify FormData, just log that we're sending it
      console.log('FormData entries:');
      for (let [key, value] of profileData.entries()) {
        console.log(key, value);
      }
    } else {
      console.log('API sending profileData:', JSON.stringify(profileData, null, 2));
      console.log('API address type:', typeof profileData.address);
      console.log('API address value:', profileData.address);
    }

    const { data } = await axios.put(`${BASE_URL}/profile/customer`, profileData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        ...(isFormData ? {} : { 'Content-Type': 'application/json' })
      }
    });
    return data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `Profile update failed: ${error.response.status}`);
    } else if (error.request) {
      throw new Error("No response from server. Please try again later.");
    } else {
      throw new Error(error.message);
    }
  }
};
