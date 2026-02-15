# API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-api-domain.com/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9336076427",
  "password": "securePassword123",
  "address": "123 Main St",
  "city": "Mumbai",
  "pincode": "400001",
  "role": "customer"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "60d5ec49c1234567890abcde",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9336076427",
      "address": "123 Main St",
      "city": "Mumbai",
      "pincode": "400001",
      "role": "customer"
    }
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):** Same as register response

### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9336076427",
    "address": "123 Main St",
    "city": "Mumbai",
    "pincode": "400001",
    "role": "customer"
  }
}
```

---

## Menu Endpoints

### Get All Menu Items
```http
GET /api/menu
GET /api/menu?category=mains
```

**Query Parameters:**
- `category` (optional): appetizers, mains, sides, desserts, beverages

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "60d5ec49c1234567890abcde",
      "name": "Butter Chicken",
      "description": "Creamy butter chicken with basmati rice",
      "price": 299,
      "category": "mains",
      "image": "url_or_emoji",
      "available": true,
      "preparationTime": 25,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Menu Item by ID
```http
GET /api/menu/:id
```

**Response (200 OK):** Single menu item object

### Create Menu Item (Admin)
```http
POST /api/menu
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Paneer Tikka",
  "description": "Spiced paneer pieces",
  "price": 249,
  "category": "appetizers",
  "image": "url",
  "available": true,
  "preparationTime": 15
}
```

### Update Menu Item (Admin)
```http
PATCH /api/menu/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "price": 259,
  "available": false
}
```

### Delete Menu Item (Admin)
```http
DELETE /api/menu/:id
Authorization: Bearer <admin_token>
```

---

## Order Endpoints

### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "menuItemId": "60d5ec49c1234567890abcde",
      "quantity": 2,
      "specialInstructions": "Less spicy"
    }
  ],
  "deliveryAddress": "123 Main St, Mumbai",
  "phone": "9336076427",
  "paymentMethod": "card"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcdf",
    "userId": "60d5ec49c1234567890abcde",
    "items": [
      {
        "menuItemId": "60d5ec49c1234567890abcde",
        "quantity": 2,
        "price": 299,
        "specialInstructions": "Less spicy"
      }
    ],
    "totalPrice": 598,
    "status": "pending",
    "deliveryAddress": "123 Main St, Mumbai",
    "phone": "9336076427",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "estimatedDeliveryTime": "2024-01-15T11:30:00Z",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

### Get All User Orders
```http
GET /api/orders
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### Get Order by ID
```http
GET /api/orders/:id
Authorization: Bearer <token>
```

**Response (200 OK):** Single order object

### Update Order Status (Admin)
```http
PATCH /api/orders/:id/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "preparing"
}
```

**Allowed statuses:** pending, confirmed, preparing, ready, delivered, cancelled

### Cancel Order
```http
DELETE /api/orders/:id
Authorization: Bearer <token>
```

---

## Health Check

### Get Server Status
```http
GET /health
```

**Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T11:00:00Z",
  "environment": "production"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error description"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid token or credentials"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "You do not have permission to access this resource"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limiting

- Rate limiting is not currently implemented but can be added
- Recommended: 100 requests per minute per IP

## Pagination

- Pagination not currently implemented
- Recommended for large datasets: add `page` and `limit` query parameters

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error

---

## Example Usage

### JavaScript/Fetch
```javascript
const token = localStorage.getItem('token');

// Get menu items
fetch('http://localhost:5000/api/menu?category=mains', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(res => res.json())
.then(data => console.log(data));

// Create order
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    items: [{menuItemId: '...', quantity: 2}],
    deliveryAddress: '123 Main St',
    phone: '9336076427',
    paymentMethod: 'card'
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

### cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "phone": "9336076427",
    "password": "pass123",
    "address": "123 Main",
    "city": "Mumbai",
    "pincode": "400001",
    "role": "customer"
  }'

# Get menu
curl -X GET http://localhost:5000/api/menu \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

For more details, check the source code in the respective controller files.
