// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { body } from 'express-validator';

// Common optional fields for all roles
const commonOptionalValidators = [
  body('fullname').optional().isLength({ min: 1, max: 100 }).trim(),
  body('phone').optional().isLength({ min: 0, max: 15 }),
  // Address should be an object, not a string
  body('address').optional().isObject(),
  body('address.street').optional().isLength({ min: 0, max: 100 }).trim(),
  body('address.district').optional().isLength({ min: 0, max: 100 }).trim(),
  body('address.city').optional().isLength({ min: 0, max: 100 }).trim(),
  body('address.country').optional().isLength({ min: 0, max: 100 }).trim(),
  body('dateOfBirth').optional().isISO8601(),
  body('image').optional().custom((value) => {
    // Allow empty string or valid URL
    if (value === '' || value === null || value === undefined) {
      return true;
    }
    // If value is provided and not empty, it must be a valid URL
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(value)) {
      throw new Error('Image must be a valid URL or empty string');
    }
    return true;
  }),
];

export const customerProfileUpdateValidation = [
  ...commonOptionalValidators,
];

export const sellerProfileUpdateValidation = [
  ...commonOptionalValidators,
  // Accept businessDescription directly or within businessInfo
  body('businessDescription').optional().isLength({ min: 0, max: 500 }).trim(),
  body('businessInfo').optional().isObject(),
  body('businessInfo.businessDescription').optional().isLength({ min: 0, max: 500 }).trim(),
  body('businessInfo.description').optional().isLength({ min: 0, max: 500 }).trim(),
  // Forbid updating immutable businessName
  body('businessName').custom((v) => {
    if (v !== undefined) throw new Error('businessName cannot be updated');
    return true;
  }),
  body('businessInfo.businessName').custom((v) => {
    if (v !== undefined) throw new Error('businessName cannot be updated');
    return true;
  }),
];

export const shipperProfileUpdateValidation = [
  ...commonOptionalValidators,
  body('vehicleInfo').optional().isObject(),
  body('vehicleInfo.vehicleType').optional().isLength({ min: 0, max: 50 }).trim(),
  body('vehicleInfo.licensePlate').optional().isLength({ min: 0, max: 20 }).trim(),
];

export default {
  customerProfileUpdateValidation,
  sellerProfileUpdateValidation,
  shipperProfileUpdateValidation,
};
