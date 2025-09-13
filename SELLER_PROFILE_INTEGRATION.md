# Seller Profile Integration - Backend & Frontend Connection

## Overview
This document describes the complete integration between the backend and frontend for seller profile management, including viewing and updating seller information.

## Backend Implementation

### Endpoints
1. **GET /auth/seller** - Fetch seller information
   - Requires: Bearer token authentication
   - Returns: Complete seller profile data
   - Controller: `AuthController.getSellerInfo`

2. **PUT /profile/seller** - Update seller profile
   - Requires: Bearer token authentication + seller role
   - Body: `{ image, address, phone, businessDescription }`
   - Controller: `ProfileController.updateSeller`
   - Validation: `sellerProfileUpdateValidation` middleware

### Data Structure
```javascript
// Seller Schema (MongoDB)
{
  username: String (required, unique),
  password: String (required),
  fullname: String (required),
  email: String (required, unique),
  businessName: String (required, immutable),
  businessDescription: String (required),
  image: String (optional),
  phone: String (optional),
  address: {
    street: String,
    district: String,
    city: String,
    country: String
  },
  isActive: Boolean (default: true),
  role: String (default: 'seller', immutable)
}
```

### Key Features
- ✅ JWT token authentication
- ✅ Role-based access control (seller only)
- ✅ Input validation with express-validator
- ✅ Immutable business name protection
- ✅ Address object structure validation
- ✅ Image URL validation

## Frontend Implementation

### Redux State Management
- **Slice**: `shopInforSlice.js`
- **Thunks**: `shopThunk.js`
- **API Layer**: `shopStatictisAPI.js`

### Components
- **VendorProfile.jsx**: Main seller profile component
- **SellerDashboard.jsx**: Dashboard with profile integration

### API Integration
```javascript
// Fetch seller info
const response = await fetch('http://localhost:5000/auth/seller', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
});

// Update seller profile
const response = await fetch('http://localhost:5000/profile/seller', {
  method: 'PUT',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(updateData)
});
```

### Data Mapping
The frontend handles data transformation between its internal format and the backend API:

**Frontend → Backend:**
- `img` → `image`
- `address` (string) → `address` (object with street, district, city, country)
- `phone` → `phone`
- `businessName` → excluded (immutable)

**Backend → Frontend:**
- `image` → `img`
- `address` (object) → `address` (formatted string)
- `phone` → `phone`
- `businessName` → `businessName`

## Key Features Implemented

### 1. Profile Viewing
- ✅ Fetches seller data on component mount
- ✅ Displays all seller information in a clean UI
- ✅ Shows loading states during data fetch
- ✅ Handles authentication token from localStorage (`authToken`)

### 2. Profile Editing
- ✅ Edit mode toggle with form controls
- ✅ Image upload functionality
- ✅ Form validation and error handling
- ✅ Save/Cancel operations
- ✅ Real-time form state management

### 3. Data Persistence
- ✅ Updates are sent to backend API
- ✅ Redux state is updated with new data
- ✅ Form resets to current values on cancel
- ✅ Loading states during save operations

### 4. Error Handling
- ✅ Network error handling
- ✅ Authentication error handling
- ✅ Validation error display
- ✅ User-friendly error messages

## Usage Instructions

### For Developers

1. **Start the Backend Server:**
   ```bash
   cd Server
   npm install
   npm start
   ```

2. **Start the Frontend Client:**
   ```bash
   cd Client
   npm install
   npm run dev
   ```

3. **Test the Integration:**
   ```bash
   node test-seller-profile.js
   ```

### For Users

1. **Login as a Seller:**
   - Use the sign-in form with seller credentials
   - The system will automatically fetch seller profile data

2. **View Profile:**
   - Navigate to the seller profile page
   - All seller information will be displayed

3. **Edit Profile:**
   - Click "Edit Profile" button
   - Modify the desired fields
   - Click "Save" to persist changes
   - Click "Cancel" to discard changes

## Security Considerations

- ✅ JWT token authentication required for all operations
- ✅ Role-based access control (seller role required)
- ✅ Input validation and sanitization
- ✅ Immutable fields protection (businessName)
- ✅ CORS configuration for frontend-backend communication

## Testing

The integration includes a comprehensive test script (`test-seller-profile.js`) that:
- Registers a test seller
- Fetches seller information
- Updates seller profile
- Verifies the changes were saved

## Troubleshooting

### Common Issues

1. **Authentication Errors:**
   - Ensure the user is logged in as a seller
   - Check that the JWT token is valid and not expired
   - Verify the token is stored in localStorage

2. **Validation Errors:**
   - Check that image URLs are valid (http/https)
   - Ensure phone numbers are 10-15 characters
   - Verify address is provided as an object

3. **Network Errors:**
   - Ensure backend server is running on port 5000
   - Check CORS configuration
   - Verify API endpoints are accessible

### Debug Steps

1. Check browser console for error messages
2. Verify network requests in browser dev tools
3. Check backend logs for server-side errors
4. Ensure database connection is working
5. Verify JWT token is being sent correctly

## Future Enhancements

- [ ] Add profile image upload with file storage
- [ ] Implement password change functionality
- [ ] Add profile completion percentage
- [ ] Add profile verification status
- [ ] Implement profile analytics and statistics
