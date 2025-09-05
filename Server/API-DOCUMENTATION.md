# E-Commerce System API Documentation

This document explains the structure and flow for each router request across all bounded contexts in the e-commerce system.

## System Architecture Overview

The system follows Domain-Driven Design (DDD) principles with the following bounded contexts:
- **Identity & Access**: User authentication and authorization
- **Customer Experience**: Shopping cart and product browsing
- **Ordering**: Order creation and management
- **Shipper Operations**: Order acceptance and delivery
- **Hub Operations**: Hub management and order allocation

---

## 1. Identity & Access Context

**Base URL**: `/auth`

### Authentication Routes

#### POST `/auth/register/customer`
**Purpose**: Register a new customer
**Flow**:
1. Validate request data (username, email, password, address)
2. Check if username/email already exists
3. Hash password using bcrypt
4. Create Customer entity with role-specific fields
5. Save to database using Mongoose discriminator
6. Generate JWT token
7. Return user data + token

**Request Body**:
```json
{
  "username": "customer1",
  "password": "password123",
  "email": "customer1@example.com",
  "fullname": "John Doe",
  "phone": "1234567890",
  "address": {
    "street": "123 Main St",
    "district": "District 1",
    "city": "Ho Chi Minh",
    "country": "Vietnam"
  }
}
```

#### POST `/auth/register/seller`
**Purpose**: Register a new seller
**Flow**:
1. Validate seller-specific fields (businessName, businessDescription)
2. Create Seller entity with business information
3. Same authentication flow as customer
4. Initialize empty listingProduct array

**Additional Fields**:
```json
{
  "businessName": "Tech Store",
  "businessDescription": "Electronics retailer"
}
```

#### POST `/auth/register/shipper`
**Purpose**: Register a new shipper
**Flow**:
1. Validate shipper-specific fields
2. Create Shipper entity
3. Initialize empty orders array
4. Set default isActive: true

**Additional Fields**:
```json
{
  "hub": "hubId",
  "vehicleInfo": {
    "type": "motorcycle",
    "plateNumber": "ABC123"
  }
}
```

#### POST `/auth/login`
**Purpose**: Authenticate user login
**Flow**:
1. Find user by username
2. Compare password with bcrypt
3. Generate JWT token with userId, role, username
4. Update lastLogin timestamp
5. Return token + user info

---

## 2. Customer Experience Context

**Base URL**: `/customer`

### Shopping Cart Routes

#### GET `/customer/cart`
**Purpose**: Retrieve customer's cart items
**Authentication**: Required (Customer role)
**Flow**:
1. Extract customerId from JWT token
2. Fetch customer document with populated cart
3. Return cart items with product details

#### POST `/customer/cart/:productId`
**Purpose**: Add item to cart
**Authentication**: Required (Customer role)
**Flow**:
1. Validate product exists
2. Create ItemDetail entity (productId, quantity, color, size)
3. Check if item already exists in cart
4. If exists: update quantity, else: add new item
5. Calculate price and subTotal
6. Save updated cart

**Request Body**:
```json
{
  "quantity": 2,
  "color": "red",
  "size": "M"
}
```

#### PUT `/customer/cart/:productId`
**Purpose**: Update cart item quantity
**Flow**:
1. Find existing cart item
2. Update quantity
3. Recalculate subTotal
4. Save changes

#### DELETE `/customer/cart/:productId`
**Purpose**: Remove item from cart
**Flow**:
1. Use MongoDB $pull to remove item
2. Match by productId, color, size
3. Return updated cart

### Product Browsing Routes

#### GET `/products`
**Purpose**: Browse available products
**Flow**:
1. Query ProductModel with filters
2. Support pagination, search, category filtering
3. Return product list with seller info

#### GET `/products/:productId`
**Purpose**: Get product details
**Flow**:
1. Find product by ID
2. Populate seller information
3. Return detailed product info

---

## 3. Ordering Context

**Base URL**: `/orders`

### Order Management Routes

#### POST `/orders`
**Purpose**: Create new order from cart items
**Authentication**: Required (Customer role)
**Flow**:
1. Extract customerId from JWT
2. Validate items array in request body
3. **Domain Service Flow**:
   - Validate each item stock availability
   - Calculate total amount
   - Create Address value object from customer profile
   - Create ItemDetail entities for each item
   - Generate unique orderId (UUID)
4. **Gateway Operations**:
   - Update product stock via ProductGateway
   - Remove ordered items from cart via ShoppingCartService
   - Allocate order to hub via HubGateway (by district)
5. Save order to database
6. Return created order

**Request Body**:
```json
{
  "items": [
    {
      "productId": "productId",
      "quantity": 2,
      "color": "red",
      "size": "M"
    }
  ]
}
```

#### GET `/orders/customer/:customerId`
**Purpose**: Get customer's order history
**Flow**:
1. Query orders by customerId
2. Populate product details
3. Sort by creation date (newest first)
4. Return order list

#### GET `/orders/:orderId`
**Purpose**: Get specific order details
**Flow**:
1. Find order by ID
2. Populate all related data (products, customer info)
3. Return complete order information

---

## 4. Shipper Operations Context

**Base URL**: `/shipper`

### Order Management Routes

#### GET `/shipper/hub/:hubId/orders`
**Purpose**: Get pending orders for shipper's hub
**Authentication**: Required (Shipper role)
**Flow**:
1. Query orders by hubId and status: 'PENDING'
2. Populate product details
3. Return available orders for acceptance

#### GET `/shipper/my-orders`
**Purpose**: Get orders assigned to authenticated shipper
**Authentication**: Required (Shipper role)
**Flow**:
1. Extract shipperId from JWT
2. Query orders by deliveryInfo.shipperId
3. Return shipper's assigned orders

#### POST `/shipper/orders/:orderId/accept`
**Purpose**: Accept order for delivery
**Authentication**: Required (Shipper role)
**Flow**:
1. **Validation**:
   - Check order exists and status is 'PENDING'
   - Verify shipper exists
2. **Order Updates**:
   - Update order status to 'SHIPPED'
   - Set deliveryInfo: shipperId, shipperName, shipperPhone
3. **Shipper Updates**:
   - Add orderId to shipper's orders array
4. **Gateway Operation**:
   - Use OrderGateway for atomic updates
5. Return updated order

#### PUT `/shipper/orders/:orderId/status`
**Purpose**: Update order delivery status
**Authentication**: Required (Shipper role)
**Flow**:
1. **Authorization**:
   - Verify shipper owns the order
   - Check current status is 'SHIPPED'
2. **Status Validation**:
   - Accept only 'DELIVERED' or 'CANCELLED'
3. **Update Order**:
   - Change status via OrderGateway
4. Return updated order

**Request Body**:
```json
{
  "status": "DELIVERED",
  "reason": "Optional cancellation reason"
}
```

---

## 5. Hub Operations Context

**Base URL**: `/hubs`

### Hub Management Routes

#### POST `/hubs`
**Purpose**: Create new hub
**Flow**:
1. Validate hub data (district, capacity)
2. Check district uniqueness
3. Create Hub aggregate
4. Save to database
5. Return created hub

#### GET `/hubs`
**Purpose**: List all hubs
**Flow**:
1. Query all hubs
2. Include order and shipper counts
3. Return hub list

#### GET `/hubs/:hubId`
**Purpose**: Get specific hub details
**Flow**:
1. Find hub by ID
2. Populate orders and shippers
3. Return detailed hub info

#### PUT `/hubs/:hubId`
**Purpose**: Update hub information
**Flow**:
1. Validate update data
2. Use Hub domain methods for updates
3. Save changes
4. Return updated hub

#### DELETE `/hubs/:hubId`
**Purpose**: Delete hub
**Flow**:
1. Check hub has no pending orders
2. Remove hub from database
3. Update affected shippers

### Shipper Assignment Routes

#### POST `/hubs/:hubId/shippers`
**Purpose**: Assign shipper to hub
**Flow**:
1. Validate shipper exists and is available
2. Add shipper to hub's shipperIds array
3. Update shipper's hub reference
4. Return updated hub

#### DELETE `/hubs/:hubId/shippers/:shipperId`
**Purpose**: Remove shipper from hub
**Flow**:
1. Remove shipper from hub's array
2. Clear shipper's hub reference
3. Return updated hub

---

## Authentication & Authorization

### JWT Token Structure
```json
{
  "userId": "mongoObjectId",
  "role": "customer|seller|shipper",
  "username": "username",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Middleware Chain
1. **AuthMiddleware.authenticate**: Verify JWT token
2. **Role-specific middleware**: Check user role permissions
3. **Validation middleware**: Validate request data
4. **Controller**: Handle business logic

### Error Handling
All routes follow consistent error response format:
```json
{
  "success": false,
  "error": "Error message"
}
```

### Success Response Format
```json
{
  "success": true,
  "message": "Operation description",
  "data": { /* response data */ }
}
```

---

## Data Flow Examples

### Complete Order Flow
1. **Customer adds items to cart** → Customer Experience Context
2. **Customer creates order** → Ordering Context
3. **System allocates to hub** → Hub Operations Context
4. **Shipper accepts order** → Shipper Operations Context
5. **Shipper delivers order** → Shipper Operations Context

### Cross-Context Communication
- **Gateway Pattern**: Used for communication between bounded contexts
- **Direct Database Access**: Each context owns its data models
- **Event-Driven**: Previously used RabbitMQ, now simplified to direct calls

This architecture ensures proper separation of concerns while maintaining data consistency across the system.
