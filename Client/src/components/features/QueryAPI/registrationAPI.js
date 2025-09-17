// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import axios from "axios";

// Base API URL
const BASE_URL = "http://localhost:5000";


const registrationAPI = async (role, formData) => {
  try {
    // Map form data to match backend expectations
    const requestBody = {
      username: formData.username,
      password: formData.password,
      email: formData.email,
    };

    // Add optional fields only if they have values
    if (formData.fullname && formData.fullname.trim()) {
      requestBody.fullname = formData.fullname;
    }
    if (formData.phone && formData.phone.trim()) {
      requestBody.phone = formData.phone;
    }

    // Add address object if provided and has required fields
    if (formData.address && formData.address.street && formData.address.district && formData.address.city) {
      requestBody.address = {
        street: formData.address.street,
        district: formData.address.district,
        city: formData.address.city,
        country: formData.address.country || "Vietnam",
      };
    }

    // Add role-specific fields
    if (role === "seller") {
      if (formData.businessName && formData.businessName.trim()) {
        requestBody.businessName = formData.businessName;
      }
      if (formData.businessDescription && formData.businessDescription.trim()) {
        requestBody.businessDescription = formData.businessDescription;
      }
    }

    if (role === "shipper") {
      if (formData.hub && formData.hub.trim()) {
        requestBody.hub = formData.hub;
      }
      if (formData.vehicleInfo && formData.vehicleInfo.type && formData.vehicleInfo.plateNumber) {
        requestBody.vehicleInfo = {
          vehicleType: formData.vehicleInfo.type,
          licensePlate: formData.vehicleInfo.plateNumber,
        };
      }
      console.log('Registration request body:', JSON.stringify(requestBody, null, 2));
    }

    // Send POST request with axios - correct endpoint matching backend routes
    const { data } = await axios.post(`${BASE_URL}/auth/register/${role}`, requestBody);

    return data;
  } catch (error) {
    console.error('Registration API error:', error);
    
    // If we have a response from the server with error details
    if (error.response?.data) {
      const serverError = error.response.data;
      const errorToThrow = new Error(serverError.error || serverError.message || 'Registration failed');
      
      // Attach additional error details if available
      if (serverError.field) errorToThrow.field = serverError.field;
      if (serverError.code) errorToThrow.code = serverError.code;
      
      throw errorToThrow;
    } 
    // Network error or no response
    else if (error.request) {
      throw new Error("No response from server. Please check your connection and try again.");
    } 
    // Other errors
    else {
      throw new Error(error.message || 'An unexpected error occurred during registration');
    }
  }
};

export default registrationAPI;
