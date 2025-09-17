// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Middleware to parse JSON fields from FormData before validation
export const parseFormDataFields = (req, res, next) => {
  try {
    // Parse JSON fields if they exist as strings
    if (req.body.address && typeof req.body.address === 'string') {
      try {
        req.body.address = JSON.parse(req.body.address);
        console.log('Parsed address from JSON string:', req.body.address);
      } catch (e) {
        console.log('Address is not valid JSON, keeping as string');
      }
    }

    if (req.body.vehicleInfo && typeof req.body.vehicleInfo === 'string') {
      try {
        req.body.vehicleInfo = JSON.parse(req.body.vehicleInfo);
        console.log('Parsed vehicleInfo from JSON string:', req.body.vehicleInfo);
      } catch (e) {
        console.log('VehicleInfo is not valid JSON, keeping as string');
      }
    }

    if (req.body.businessInfo && typeof req.body.businessInfo === 'string') {
      try {
        req.body.businessInfo = JSON.parse(req.body.businessInfo);
        console.log('Parsed businessInfo from JSON string:', req.body.businessInfo);
      } catch (e) {
        console.log('BusinessInfo is not valid JSON, keeping as string');
      }
    }

    console.log('Parsed request body:', req.body);
    next();
  } catch (error) {
    console.error('Error parsing FormData fields:', error);
    next(error);
  }
};
