// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Utility functions for handling address data

/**
 * Converts address object to display string
 * @param {Object|string} address - Address object or string
 * @returns {string} Formatted address string for display
 */
export const formatAddressForDisplay = (address) => {
  if (!address) return '';
  
  // Handle the case where address is already "[object Object]" string - return empty to force manual entry
  if (typeof address === 'string') {
    if (address === '[object Object]') {
      return '';
    }
    return address;
  }
  
  if (typeof address === 'object' && address !== null) {
    const parts = [
      address.street,
      address.district,
      address.city,
      address.country
    ].filter(part => part && part.trim() !== '');
    
    return parts.join(', ');
  }
  
  return '';
};

/**
 * Converts address string to object structure for backend
 * @param {string} addressString - Address string from form
 * @returns {Object} Address object structure
 */
export const parseAddressString = (addressString) => {
  if (!addressString || typeof addressString !== 'string' || addressString === '[object Object]') {
    return { street: '', district: '', city: '', country: '' };
  }
  
  // Simple parsing - split by comma and assign to fields
  const parts = addressString.split(',').map(part => part.trim());
  
  return {
    street: parts[0] || '',
    district: parts[1] || '',
    city: parts[2] || '',
    country: parts[3] || ''
  };
};

/**
 * Gets address value for form input
 * @param {Object|string} address - Address from Redux state
 * @param {Object|string} userAddress - Address from auth state
 * @returns {string} Address string for form input
 */
export const getAddressForForm = (address, userAddress) => {
  const primaryAddress = address || userAddress;
  
  // Handle address properly - if it's corrupted as [object Object], start fresh
  if (primaryAddress && typeof primaryAddress === 'object' && primaryAddress !== null) {
    // If it's a proper address object, format it
    const parts = [
      primaryAddress.street,
      primaryAddress.district, 
      primaryAddress.city,
      primaryAddress.country
    ].filter(part => part && part.trim() !== '');
    return parts.join(', ');
  } else if (typeof primaryAddress === 'string' && primaryAddress !== '[object Object]') {
    // If it's a valid string, use it
    return primaryAddress;
  }
  
  // If it's [object Object] or invalid, return empty for manual entry
  return '';
};
