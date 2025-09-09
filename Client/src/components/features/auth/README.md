# Authentication System Documentation

## Overview

This authentication system provides role-based login functionality for three user types: **Customer**, **Seller**, and **Shipper**. When a user logs in, the system:

1. Stores user information in the auth slice
2. Stores the JWT token in localStorage
3. Automatically fetches and populates role-specific data in their respective slices
4. Handles role-based navigation

## Architecture

### Core Files

- **`authAPI.js`** - API calls for login/logout and token management
- **`authSlice.js`** - Redux slice for authentication state
- **`authThunk.js`** - Async thunks for login and logout operations
- **`authUtils.js`** - Utility functions for authentication initialization
- **`useAuthInitialization.js`** - Hook for app startup authentication
- **`useLogout.js`** - Hook for logout functionality
- **`index.js`** - Centralized exports

### User Schema Integration

Based on the server-side user entities:

```javascript
// Base User properties
{
  userID: string,
  username: string,
  password: string, // Not stored in client state
  fullname: string,
  dateOfBirth: Date,
  image: string,
  email: string,
  address: object,
  phone: string,
  role: "customer" | "seller" | "shipper",
  isActive: boolean
}

// Customer extends User
{
  shoppingCart: array,
  order: array
}

// Seller extends User  
{
  businessName: string,
  businessDescription: string,
  listingProduct: array,
  orders: array
}

// Shipper extends User
{
  listingProduct: array,
  hub: object,
  order: array
}
```

## Usage

### 1. App Initialization

In your main App component:

```javascript
import { useAuthInitialization } from './components/features/auth';

function App() {
  const { isAuthenticated, user, role, isLoading } = useAuthInitialization();
  
  // Your app logic
  return (
    <div>
      {/* Your app content */}
    </div>
  );
}
```

### 2. Login Form

The `SignInForm` component automatically handles:
- Login submission
- Role-based data fetching
- Navigation based on user role

```javascript
// Customer -> Stays on current page, fetches customer data
// Seller -> Navigates to /seller/products, fetches seller data  
// Shipper -> Navigates to /shipper/dashboard, fetches shipper data
```

### 3. Logout

Use the logout hook:

```javascript
import { useLogout } from './components/features/auth';

function LogoutButton() {
  const { logout } = useLogout();
  
  return (
    <button onClick={logout}>
      Logout
    </button>
  );
}
```

### 4. Accessing User Data

```javascript
import { useSelector } from 'react-redux';

function UserProfile() {
  // Auth state
  const { user, role, isAuthenticated } = useSelector(state => state.auth);
  
  // Role-specific data
  const customerData = useSelector(state => state.customer);
  const sellerData = useSelector(state => state.shop);
  const shipperData = useSelector(state => state.shipper);
  
  return (
    <div>
      {isAuthenticated && (
        <div>
          <h1>Welcome, {user.fullname}</h1>
          <p>Role: {role}</p>
        </div>
      )}
    </div>
  );
}
```

## State Management

### Auth Slice State

```javascript
{
  user: null | UserObject,
  role: null | "customer" | "seller" | "shipper",
  token: null | string,
  status: "idle" | "loading" | "succeeded" | "failed",
  error: null | string,
  isAuthenticated: boolean
}
```

### Role-Specific Slices

Each role has its own slice that gets populated after login:

- **Customer Slice**: Shopping cart, order history, personal info
- **Shop Slice**: Business info, product listings, sales data
- **Shipper Slice**: Hub assignment, current orders, delivery history

## Authentication Flow

### Login Process

1. User submits credentials via `SignInForm`
2. `loginUser` thunk calls the login API
3. API response contains `{ user, token, role }`
4. Token is stored in localStorage
5. User data is stored in auth slice
6. Role-specific data is fetched automatically
7. User is redirected based on their role

### Logout Process

1. User calls `logout` function
2. `logoutUser` thunk is dispatched
3. Token is removed from localStorage
4. All role-specific slices are cleared
5. Auth state is reset
6. User is redirected to home page

### App Initialization

1. `useAuthInitialization` hook runs on app start
2. Checks localStorage for existing token
3. If token exists, initializes auth state
4. If user data is available, fetches role-specific data

## Security Features

- JWT tokens stored in localStorage
- Automatic token validation on app startup
- Role-based data access
- Complete data cleanup on logout
- Error handling for failed authentication

## API Endpoints

The system expects these server endpoints:

- `POST /auth/login` - User login
- Token-protected endpoints for role-specific data:
  - Customer data endpoints
  - Seller data endpoints  
  - Shipper data endpoints

## Error Handling

- Login failures are displayed in the SignInForm
- Network errors are caught and displayed
- Invalid tokens trigger automatic logout
- Missing role data is handled gracefully

## Best Practices

1. Always use the provided hooks for auth operations
2. Check `isAuthenticated` before accessing user data
3. Handle loading states appropriately
4. Use role-based conditional rendering
5. Clear sensitive data on logout
6. Validate user permissions on the server side
