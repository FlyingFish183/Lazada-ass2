import axios from "axios";

// Base API URL
const BASE_URL = "http://localhost:5000";

// Update Password API
export const updatePasswordAPI = async (passwordData) => {
  try {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    
    if (!token) {
      throw new Error("No authentication token found");
    }

    const { data } = await axios.put(`${BASE_URL}/updateprofile/customer/password`, passwordData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    return data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `Password update failed: ${error.response.status}`);
    } else if (error.request) {
      throw new Error("No response from server. Please try again later.");
    } else {
      throw new Error(error.message);
    }
  }
};
