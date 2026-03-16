# 📡 SHOPY4KART - API REFERENCE

## 🎯 **API Overview**

**Base URL:** `http://localhost:5000/api`  
**Authentication:** JWT Bearer Token  
**Content-Type:** `application/json`  

---

## 🔐 **AUTHENTICATION ENDPOINTS**

### **POST /auth/register**
Register a new user account.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com", 
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Missing fields
{
  "error": "username is required"
}

// 409 Conflict - User exists
{
  "error": "User already exists"
}
```

### **POST /auth/login**
Authenticate existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe", 
    "email": "john@example.com"
  }
}
```

**Error Responses:**
```json
// 401 Unauthorized - Invalid credentials
{
  "error": "Invalid credentials"
}
```

---

## 🛍️ **PRODUCT ENDPOINTS**

### **GET /products**
Retrieve products with optional filtering.

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `category` | string | Filter by category | `Electronics` |
| `search` | string | Search in title/description | `iPhone` |
| `min_price` | number | Minimum price filter | `100` |
| `max_price` | number | Maximum price filter | `1000` |
| `sort_by` | string | Sort field | `price`, `created_at` |
| `page` | number | Page number (default: 1) | `2` |
| `per_page` | number | Items per page (default: 12) | `20` |

**Request Example:**
```http
GET /api/products?category=Electronics&search=iPhone&page=1&per_page=10
```

**Response (200 OK):**
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "iPhone 15 Pro Max",
      "description": "Latest Apple iPhone with advanced camera system",
      "category": "Electronics",
      "price": 1199.99,
      "original_price": 1299.99,
      "stock": 50,
      "image_url": "/static/images/products/abc123.png",
      "rating": 4.5,
      "reviews_count": 150,
      "discount_percentage": 8,
      "is_featured": true,
      "tags": ["smartphone", "apple", "5g"],
      "specifications": {
        "brand": "Apple",
        "color": "Titanium Blue",
        "storage": "256GB"
      },
      "created_at": "2023-12-01T10:30:00Z",
      "updated_at": "2023-12-01T10:30:00Z"
    }
  ],
  "total": 25,
  "page": 1,
  "per_page": 10,
  "total_pages": 3
}
```

### **GET /products/{id}**
Get single product by ID.

**Path Parameters:**
- `id` (string): Product ObjectId

**Response (200 OK):**
```json
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "iPhone 15 Pro Max",
    "description": "Latest Apple iPhone with advanced camera system",
    "category": "Electronics",
    "price": 1199.99,
    "original_price": 1299.99,
    "stock": 50,
    "image_url": "/static/images/products/abc123.png",
    "rating": 4.5,
    "reviews_count": 150,
    "discount_percentage": 8,
    "tags": ["smartphone", "apple", "5g"],
    "specifications": {
      "brand": "Apple",
      "color": "Titanium Blue", 
      "storage": "256GB"
    },
    "created_at": "2023-12-01T10:30:00Z"
  }
}
```

**Error Responses:**
```json
// 404 Not Found
{
  "error": "Product not found"
}
```

### **POST /products** 🔒
Create new product (requires authentication).

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Smartphone",
  "description": "Amazing new smartphone with great features",
  "category": "Electronics",
  "price": 699.99,
  "original_price": 799.99,
  "stock": 100,
  "discount_percentage": 12,
  "is_featured": false,
  "tags": ["smartphone", "android", "5g"],
  "specifications": {
    "brand": "Samsung",
    "color": "Black",
    "storage": "128GB"
  }
}
```

**Response (201 Created):**
```json
{
  "message": "Product created successfully",
  "product": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "New Smartphone",
    "description": "Amazing new smartphone with great features",
    "category": "Electronics",
    "price": 699.99,
    "stock": 100,
    "image_url": "/static/images/products/generated_xyz789.png",
    "rating": 4.0,
    "reviews_count": 0,
    "created_at": "2023-12-02T14:15:00Z"
  }
}
```

### **GET /categories**
Get all product categories.

**Response (200 OK):**
```json
{
  "categories": [
    {
      "name": "Electronics",
      "count": 45
    },
    {
      "name": "Fashion", 
      "count": 38
    },
    {
      "name": "Groceries",
      "count": 67
    },
    {
      "name": "Books",
      "count": 23
    },
    {
      "name": "Home",
      "count": 29
    },
    {
      "name": "Sports",
      "count": 15
    }
  ]
}
```

---

## 🛒 **CART ENDPOINTS**

### **GET /cart** 🔒
Get current user's shopping cart.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response (200 OK):**
```json
{
  "cart": {
    "_id": "507f1f77bcf86cd799439013",
    "user_id": "507f1f77bcf86cd799439011",
    "items": [
      {
        "product_id": "507f1f77bcf86cd799439014",
        "quantity": 2,
        "price": 1199.99,
        "product": {
          "_id": "507f1f77bcf86cd799439014",
          "title": "iPhone 15 Pro Max",
          "image_url": "/static/images/products/abc123.png",
          "price": 1199.99,
          "stock": 48
        }
      }
    ],
    "total": 2399.98,
    "updated_at": "2023-12-02T15:30:00Z"
  }
}
```

**Empty Cart Response:**
```json
{
  "cart": {
    "items": [],
    "total": 0
  }
}
```

### **POST /cart/add** 🔒
Add item to cart.

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "product_id": "507f1f77bcf86cd799439014",
  "quantity": 2
}
```

**Response (200 OK):**
```json
{
  "message": "Item added to cart",
  "cart": {
    "items": [
      {
        "product_id": "507f1f77bcf86cd799439014",
        "quantity": 2,
        "price": 1199.99
      }
    ],
    "total": 2399.98,
    "updated_at": "2023-12-02T15:30:00Z"
  }
}
```

**Error Responses:**
```json
// 404 Not Found - Product doesn't exist
{
  "error": "Product not found"
}

// 400 Bad Request - Insufficient stock
{
  "error": "Insufficient stock"
}
```

### **PUT /cart/update/{product_id}** 🔒
Update cart item quantity.

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Path Parameters:**
- `product_id` (string): Product ObjectId

**Request Body:**
```json
{
  "quantity": 5
}
```

**Response (200 OK):**
```json
{
  "message": "Cart updated",
  "cart": {
    "items": [
      {
        "product_id": "507f1f77bcf86cd799439014",
        "quantity": 5,
        "price": 1199.99
      }
    ],
    "total": 5999.95,
    "updated_at": "2023-12-02T15:45:00Z"
  }
}
```

### **DELETE /cart/remove/{product_id}** 🔒
Remove item from cart.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Path Parameters:**
- `product_id` (string): Product ObjectId

**Response (200 OK):**
```json
{
  "message": "Item removed from cart",
  "cart": {
    "items": [],
    "total": 0,
    "updated_at": "2023-12-02T15:50:00Z"
  }
}
```

### **DELETE /cart/clear** 🔒
Clear entire cart.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response (200 OK):**
```json
{
  "message": "Cart cleared"
}
```

---

## 📦 **ORDER ENDPOINTS**

### **POST /orders** 🔒
Create new order from cart.

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "shipping_address": "123 Main St, New York, NY 10001",
  "payment_method": "card"
}
```

**Response (201 Created):**
```json
{
  "message": "Order created successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439015",
    "order_id": "SPY123456",
    "user_id": "507f1f77bcf86cd799439011",
    "items": [
      {
        "product_id": "507f1f77bcf86cd799439014",
        "quantity": 2,
        "price": 1199.99
      }
    ],
    "total": 2399.98,
    "shipping_address": "123 Main St, New York, NY 10001",
    "payment_method": "card",
    "status": "processing",
    "delivery_eta": "2023-12-02T16:10:00Z",
    "created_at": "2023-12-02T16:00:00Z"
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Empty cart
{
  "error": "Cart is empty"
}
```

### **GET /orders** 🔒
Get user's order history.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response (200 OK):**
```json
{
  "orders": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "order_id": "SPY123456",
      "user_id": "507f1f77bcf86cd799439011",
      "items": [
        {
          "product_id": "507f1f77bcf86cd799439014", 
          "quantity": 2,
          "price": 1199.99
        }
      ],
      "total": 2399.98,
      "shipping_address": "123 Main St, New York, NY 10001",
      "status": "delivered",
      "delivery_eta": "2023-12-02T16:10:00Z",
      "created_at": "2023-12-02T16:00:00Z"
    }
  ]
}
```

---

## 🛠️ **UTILITY ENDPOINTS**

### **POST /init-data**
Initialize sample data for testing.

**Response (200 OK):**
```json
{
  "message": "Sample data initialized successfully"
}
```

**Error Response:**
```json
{
  "error": "Database connection failed"
}
```

### **GET /**
Health check endpoint.

**Response (200 OK):**
```json
{
  "message": "Welcome to Shopy4Kart API",
  "status": "running"
}
```

---

## 🚨 **ERROR HANDLING**

### **HTTP Status Codes**
| Code | Status | Description |
|------|--------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Authentication required |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 500 | Internal Server Error | Server error |

### **Error Response Format**
```json
{
  "error": "Descriptive error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Additional error details"
  }
}
```

### **Common Error Examples**
```json
// Validation Error
{
  "error": "email is required",
  "code": "VALIDATION_ERROR"
}

// Authentication Error
{
  "error": "Token has expired", 
  "code": "TOKEN_EXPIRED"
}

// Resource Not Found
{
  "error": "Product not found",
  "code": "RESOURCE_NOT_FOUND"
}

// Server Error
{
  "error": "Database connection failed",
  "code": "DATABASE_ERROR"
}
```

---

## 🔑 **AUTHENTICATION**

### **JWT Token Structure**
```javascript
// Header
{
  "typ": "JWT",
  "alg": "HS256"
}

// Payload
{
  "identity": "507f1f77bcf86cd799439011",
  "iat": 1701529200,  // Issued at
  "exp": 1701615600,  // Expires at
  "type": "access"
}
```

### **Token Usage**
```http
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZGVudGl0eSI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImlhdCI6MTcwMTUyOTIwMCwiZXhwIjoxNzAxNjE1NjAwLCJ0eXBlIjoiYWNjZXNzIn0.signature
```

### **Token Validation**
- Tokens expire after 24 hours
- Include user identity for protected routes
- Automatically validated by `@jwt_required()` decorator
- Invalid/expired tokens return 401 Unauthorized

---

## 📝 **REQUEST/RESPONSE EXAMPLES**

### **Complete User Journey Example**

#### **1. Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

#### **2. Login User**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com", 
    "password": "securepass123"
  }'
```

#### **3. Get Products**
```bash
curl -X GET "http://localhost:5000/api/products?category=Electronics&page=1"
```

#### **4. Add to Cart**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "507f1f77bcf86cd799439014",
    "quantity": 1
  }'
```

#### **5. Create Order**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "shipping_address": "123 Main St, NY 10001",
    "payment_method": "card"
  }'
```

---

## ⚡ **RATE LIMITING & BEST PRACTICES**

### **Rate Limits**
- **General:** 100 requests per minute per IP
- **Authentication:** 5 attempts per minute per IP
- **Cart operations:** 50 requests per minute per user

### **Best Practices**
1. **Always include Content-Type header** for POST/PUT requests
2. **Handle token expiration** gracefully in client applications  
3. **Validate input data** before sending requests
4. **Use HTTPS** in production environments
5. **Implement retry logic** for network failures
6. **Cache responses** when appropriate

### **SDK/Client Libraries**
```typescript
// Frontend Axios configuration example
import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Auto-attach JWT token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

---

**This API reference provides complete documentation for integrating with the Shopy4Kart platform. All endpoints are production-ready and follow RESTful conventions! 🚀**