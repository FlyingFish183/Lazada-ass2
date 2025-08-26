# Lazada E-commerce Platform

A simplified e-commerce platform built with React, Redux, and Tailwind CSS.

## Features

### 🔐 User Authentication System
- **Role-based Registration**: Sign up as Customer, Vendor, or Shipper
- **Secure Login**: Role-specific authentication with validation
- **Protected Routes**: Role-based access control to different sections
- **Form Validation**: Client-side validation for all registration fields

### 👥 User Roles

#### Customer 🛒
- Browse and purchase products
- Manage shopping cart
- View order history
- Access customer dashboard

#### Vendor 🏪
- Sell products on the platform
- Manage business profile
- Access vendor dashboard (coming soon)

#### Shipper 🚚
- Deliver products to customers
- Manage delivery assignments
- Access shipper dashboard (coming soon)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Navigate to the Client directory:
   ```bash
   cd Client
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Usage

#### Registration
1. Click "Sign Up" in the navigation bar
2. Choose your role (Customer, Vendor, or Shipper)
3. Fill in the required information:
   - **Username**: 8-15 characters, letters and numbers only
   - **Password**: 8-20 characters with uppercase, lowercase, digit, and special character
   - **Role-specific fields**:
     - Customer: Name, Address, Profile Picture
     - Vendor: Business Name, Business Address, Profile Picture
     - Shipper: Distribution Hub, Profile Picture

#### Login
1. Click "Login" in the navigation bar
2. Select your role
3. Enter your username and password
4. Access your role-specific dashboard

#### Role-based Access
- **Customer**: Access `/customer/dashboard` after login
- **Vendor**: Access `/seller/*` routes after login
- **Shipper**: Access `/shipper/*` routes after login

## Technical Details

### Tech Stack
- **Frontend**: React 19, Redux Toolkit, React Router
- **Styling**: Tailwind CSS
- **State Management**: Redux with RTK Query
- **Authentication**: Custom role-based auth system

### Project Structure
```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── commons/        # Shared components
│   ├── features/       # Redux slices and thunks
│   └── layouts/        # Layout components
├── pages/              # Page components
├── routes/             # Routing configuration
└── app/                # Redux store configuration
```

### Key Components
- `AuthModal`: Unified authentication modal
- `UnifiedLoginForm`: Role-based login form
- `UnifiedSignUpForm`: Role-based registration form
- `ProtectedRoute`: Route protection based on authentication and role
- `CustomerDashboard`: Customer-specific dashboard

## Development

### Adding New Features
1. Create new components in appropriate directories
2. Add Redux slices for state management if needed
3. Update routing configuration
4. Add role-based access control where necessary

### Testing Authentication
- Use the mock API system for development
- Test different user roles and their access permissions
- Verify form validation and error handling

## Future Enhancements
- Backend API integration
- Real database implementation
- Enhanced security features
- Role-specific dashboards for vendors and shippers
- Product management system
- Order processing system

## License
This project is for educational purposes.
