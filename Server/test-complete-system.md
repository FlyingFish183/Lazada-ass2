# E-commerce System Complete Testing Guide

This guide provides step-by-step CURL commands to test the entire e-commerce system workflow.

## Prerequisites
- Server running on http://localhost:5000
- Replace placeholders with actual values during testing:
  - `<CUSTOMER_TOKEN>`, `<SELLER_TOKEN>`, `<SHIPPER_TOKEN>`
  - `<CUSTOMER_ID>`, `<SELLER_ID>`, `<SHIPPER_ID>`
  - `<PRODUCT_ID>`, `<ORDER_ID>`, `<HUB_ID>`

## 1. User Registration

### Customer Registration
```bash
curl -X POST http://localhost:5000/auth/register/customer \
  -H "Content-Type: application/json" \
  -d '{
    "username": "customer1",
    "password": "password123",
    "email": "customer1@example.com",
    "fullname": "John Doe",
    "phone": "1234567890",
    "address": {
      "street": "123 Main St",
      "district": "Downtown",
      "city": "New York",
      "country": "USA"
    }
  }'
```

### Seller Registration
```bash
curl -X POST http://localhost:5000/auth/register/seller \
  -H "Content-Type: application/json" \
  -d '{
    "username": "seller1",
    "password": "password123",
    "email": "seller1@example.com",
    "fullname": "Jane Smith",
    "phone": "0987654321",
    "businessName": "Tech Store",
    "businessDescription": "Electronics and gadgets retailer",
    "address": {
      "street": "456 Business Ave",
      "district": "Commercial",
      "city": "New York",
      "country": "USA"
    }
  }'
```

### Shipper Registration
```bash
curl -X POST http://localhost:5000/auth/register/shipper \
  -H "Content-Type: application/json" \
  -d '{
    "username": "shipper1",
    "password": "password123",
    "email": "shipper1@example.com",
    "fullname": "Bob Wilson",
    "phone": "5555555555",
    "address": {
      "street": "789 Delivery Rd",
      "district": "Industrial",
      "city": "New York",
      "country": "USA"
    },
    "vehicleInfo": {
      "vehicleType": "motorcycle",
      "licensePlate": "ABC123"
    }
  }'
```

## 2. User Login

### Customer Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "customer1",
    "password": "password123"
  }'
```

### Seller Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "seller1",
    "password": "password123"
  }'
```

### Shipper Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "shipper1",
    "password": "password123"
  }'
```

## 3. Hub Management

### Create Hub (Admin/System)
```bash
curl -X POST http://localhost:5000/hubs \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Central Hub NYC",
    "address": {
      "street": "100 Hub Street",
      "district": "Logistics",
      "city": "New York",
      "country": "USA"
    },
    "capacity": 1000
  }'
```

### Assign Shipper to Hub
```bash
curl -X POST http://localhost:5000/hubs/<HUB_ID>/shippers \
  -H "Content-Type: application/json" \
  -d '{
    "shipperId": "<SHIPPER_ID>"
  }'
```

## 4. Product Management (Seller)

### Add Product
```bash
curl -X POST http://localhost:5000/seller/addproducts \
  -H "Authorization: Bearer <SELLER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Smartphone X",
    "category": "ELECTRONICS",
    "price": 599.99,
    "quantity": 50,
    "img": [
      {
        "url": "https://example.com/phone1.jpg",
        "alt": "Smartphone X front view"
      }
    ],
    "color": ["Black", "White", "Blue"],
    "size": ["128GB", "256GB"],
    "rating": 5,
    "status": "ACTIVE"
  }'
```

### List Seller Products
```bash
curl -X GET http://localhost:5000/seller/listproducts \
  -H "Authorization: Bearer <SELLER_TOKEN>"
```

### Update Product
```bash
curl -X PUT http://localhost:5000/seller/updateproducts/<PRODUCT_ID> \
  -H "Authorization: Bearer <SELLER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 549.99,
    "quantity": 45,
    "status": "ACTIVE"
  }'
```

## 5. Product Catalog (Public)

### Browse Products
```bash
curl -X GET http://localhost:5000/catalog/products
```

### Search Products
```bash
curl -X GET "http://localhost:5000/catalog/products?search=smartphone&category=Electronics"
```

### Get Product Details
```bash
curl -X GET http://localhost:5000/catalog/products/<PRODUCT_ID>
```

## 6. Cart Management (Customer)

### View Cart
```bash
curl -X GET http://localhost:5000/customer/cart \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>"
```

### Add Item to Cart
```bash
curl -X POST http://localhost:5000/customer/cart/<PRODUCT_ID> \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 2,
    "color": "Black",
    "size": "128GB"
  }'
```

### Update Cart Item
```bash
curl -X PUT http://localhost:5000/customer/cart/<PRODUCT_ID> \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 3,
    "color": "Black",
    "size": "128GB"
  }'
```

### Remove Item from Cart
```bash
curl -X DELETE http://localhost:5000/customer/cart/<PRODUCT_ID> \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>"
```

## 7. Order Management

### Create Order (Customer)
```bash
curl -X POST http://localhost:5000/orders \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "<PRODUCT_ID>",
        "quantity": 2,
        "color": "Black",
        "size": "128GB"
      }
    ],
    "shippingAddress": {
      "name": "John Doe",
      "phone": "1234567890",
      "street": "123 Main St",
      "district": "Downtown",
      "city": "New York",
      "country": "USA"
    }
  }'
```

### View Customer Orders
```bash
curl -X GET http://localhost:5000/orders \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>"
```

### Get Order Details
```bash
curl -X GET http://localhost:5000/orders/<ORDER_ID> \
  -H "Authorization: Bearer <CUSTOMER_TOKEN>"
```

## 8. Shipper Order Management

### View Hub Orders (Shipper)
```bash
curl -X GET http://localhost:5000/shipper/hub/<HUB_ID>/orders \
  -H "Authorization: Bearer <SHIPPER_TOKEN>"
```

### View My Orders (Shipper)
```bash
curl -X GET http://localhost:5000/shipper/my-orders \
  -H "Authorization: Bearer <SHIPPER_TOKEN>"
```

### Accept Order (Shipper)
```bash
curl -X POST http://localhost:5000/shipper/orders/<ORDER_ID>/accept \
  -H "Authorization: Bearer <SHIPPER_TOKEN>"
```

### Update Order Status (Shipper)
```bash
curl -X PUT http://localhost:5000/shipper/orders/<ORDER_ID>/status \
  -H "Authorization: Bearer <SHIPPER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "DELIVERED"
  }'
```

## Testing Workflow

1. **Setup Phase**: Register users (customer, seller, shipper) and create hub
2. **Product Phase**: Seller adds products to catalog
3. **Shopping Phase**: Customer browses products and adds to cart
4. **Order Phase**: Customer creates order (items removed from cart automatically)
5. **Fulfillment Phase**: Shipper accepts and processes order

## Expected Behaviors

- Cart items should be automatically removed when order is created
- Product stock should decrease when orders are placed
- Orders should be assigned to appropriate hubs based on location
- Shippers can only see orders assigned to their hub
- All operations should include proper authentication and authorization

## Debugging Tips

- Check server logs for detailed error messages
- Verify JWT tokens are valid and not expired
- Ensure all required fields are provided in requests
- Check database state after each operation