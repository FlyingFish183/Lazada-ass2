# E-commerce Backend - Identity & Access Context

A Domain-Driven Design (DDD) implementation of an e-commerce backend with role-based authentication and authorization for Customers, Sellers, and Shippers.

## 🏗️ Architecture

This project follows Domain-Driven Design principles with a clean architecture:

```
commerce-platform/
├── identity-access/           # Identity & Access Bounded Context
│   ├── domain/               # Business logic and rules
│   │   ├── entities/         # Domain entities (User)
│   │   ├── repositories/     # Repository interfaces
│   │   └── service/          # Domain services (AuthDomainService)
│   ├── application/          # Application services (AuthService)
│   ├── infrastructure/       # Data access and external concerns
│   │   ├── models/           # MongoDB models
│   │   └── userRepository.js # Repository implementation
│   └── presentation/         # Controllers, routes, middleware
│       ├── controller/       # HTTP controllers
│       ├── middleware/       # Authentication middleware
│       └── router/           # Route definitions
├── platform-commons/        # Shared infrastructure
│   └── database/            # Database connection
├── app.js                   # Express app configuration
└── server.js               # Server startup
```

## 🚀 Features

### Authentication & Authorization
- **JWT-based authentication** with role-specific token expiration
- **Role-based access control** (Customer, Seller, Shipper)
- **Account security** with login attempt limiting and account locking
- **Password hashing** using bcrypt with salt rounds

### User Roles
- **Customer**: Browse products, manage orders, track shipments
- **Seller**: Manage products, process orders, view analytics
- **Shipper**: Handle deliveries, update shipping status, manage routes

### API Endpoints

#### Public Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh-token` - Token refresh

#### Protected Endpoints (require authentication)
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password

#### Role-specific Dashboards
- `GET /api/auth/customer-dashboard` - Customer dashboard (Customer role)
- `GET /api/auth/seller-dashboard` - Seller dashboard (Seller role)
- `GET /api/auth/shipper-dashboard` - Shipper dashboard (Shipper role)

#### User Management (Business roles only)
- `GET /api/auth/customers` - List customers (Seller/Shipper)
- `GET /api/auth/sellers` - List sellers (Seller/Shipper)
- `GET /api/auth/shippers` - List shippers (Seller/Shipper)
- `GET /api/auth/verified-sellers` - List verified sellers
- `GET /api/auth/verified-shippers` - List verified shippers

## 🛠️ Setup

### Prerequisites
- Node.js 16+
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

1. **Clone and navigate to the server directory**
```bash
cd Server
npm install
```

2. **Configure environment variables**
```bash
# Update .env file with your values
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your-jwt-secret-key-change-this-in-production
SESSION_SECRET=your-super-secret-session-key
PORT=5000
NODE_ENV=development
```

3. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 📝 API Usage Examples

### User Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "seller@example.com",
    "username": "seller123",
    "password": "securepassword",
    "role": "seller",
    "profile": {
      "businessName": "My Store",
      "phone": "+1234567890",
      "businessType": "individual"
    }
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "loginIdentifier": "seller@example.com",
    "password": "securepassword"
  }'
```

### Access Protected Endpoint
```bash
curl -X GET http://localhost:5000/api/auth/seller-dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔐 Role-Based Access Control

### Token Structure
JWT tokens include role-specific information:
```json
{
  "userId": "user_id",
  "email": "user@example.com",
  "username": "username",
  "role": "seller",
  "profile": {
    "businessName": "My Store",
    "verificationStatus": "pending"
  }
}
```

### Token Expiration by Role
- **Customer**: 24 hours (longer sessions for convenience)
- **Seller**: 8 hours (medium security)
- **Shipper**: 4 hours (higher security for logistics)

### Middleware Usage
```javascript
import { 
  authenticate, 
  requireSeller, 
  requireProductManagement 
} from './middleware/authMiddleware.js';

// Require authentication
router.use(authenticate);

// Require specific role
router.get('/seller-only', requireSeller, controller);

// Require business permission
router.post('/products', requireProductManagement, controller);
```

## 🗄️ Database Schema

### User Model
```javascript
{
  email: String (unique),
  username: String (unique),
  passwordHash: String,
  role: 'customer' | 'seller' | 'shipper',
  profile: {
    // Role-specific profile data
    // Customer: firstName, lastName, addresses, preferences
    // Seller: businessName, businessType, verificationStatus
    // Shipper: firstName, lastName, vehicleInfo, serviceAreas
  },
  isActive: Boolean,
  lastLogin: Date,
  loginAttempts: Number,
  lockUntil: Date
}
```

## 🛡️ Security Features

- **Password hashing** with bcrypt (12 salt rounds)
- **JWT token validation** with configurable expiration
- **Account locking** after 5 failed login attempts (2-hour lockout)
- **Input validation** using express-validator
- **CORS configuration** for frontend integration
- **Environment-based configuration** for security

## 🚦 Health Check

Check if the API is running:
```bash
curl http://localhost:5000/health
```

## 📚 Development

### Project Structure
- **Domain Layer**: Business logic and rules
- **Application Layer**: Use cases and orchestration
- **Infrastructure Layer**: Database and external services
- **Presentation Layer**: HTTP controllers and routes

### Adding New Features
1. Define domain entities and business rules
2. Create application services for use cases
3. Implement infrastructure (repositories, models)
4. Add presentation layer (controllers, routes)
5. Configure middleware and validation

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `SESSION_SECRET` | Session secret (fallback) | Required |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## 🤝 Contributing

1. Follow Domain-Driven Design principles
2. Maintain clean architecture separation
3. Add proper validation and error handling
4. Include comprehensive tests
5. Update documentation

## 📄 License

ISC License
