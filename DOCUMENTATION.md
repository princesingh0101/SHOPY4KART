# 📚 SHOPY4KART - COMPLETE DOCUMENTATION

## 🎯 **TABLE OF CONTENTS**

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Getting Started](#getting-started)
4. [API Documentation](#api-documentation)
5. [Frontend Components](#frontend-components)
6. [Backend Services](#backend-services)
7. [Database Schema](#database-schema)
8. [Authentication](#authentication)
9. [Deployment Guide](#deployment-guide)
10. [Customization Guide](#customization-guide)
11. [Troubleshooting](#troubleshooting)

---

## 📋 **PROJECT OVERVIEW**

### **What is Shopy4Kart?**
Shopy4Kart is a modern, full-stack e-commerce platform designed to deliver ultra-fast shopping experiences. Inspired by industry leaders like Amazon, Flipkart, and Blinkit, it features 10-minute delivery simulation, AI-powered product images, and a professional user interface.

### **Key Features**
- ⚡ **10-minute delivery simulation**
- 🤖 **AI-generated product images**
- 🛒 **Real-time shopping cart**
- 👤 **User authentication and profiles**
- ⚙️ **Admin dashboard**
- 📱 **Mobile-first responsive design**
- 🌙 **Dark/Light mode**
- 🎨 **Modern animations and UI**

### **Tech Stack**
- **Frontend:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Flask, Python, JWT Authentication
- **Database:** MongoDB (configurable)
- **Styling:** Tailwind CSS with custom animations
- **State Management:** React Context API

---

## 🏗️ **ARCHITECTURE**

### **System Architecture**
```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐
│                 │ <─────────────> │                 │
│   Next.js App   │                 │   Flask API     │
│  (Port 3000)    │                 │  (Port 5000)    │
│                 │                 │                 │
└─────────────────┘                 └─────────────────┘
         │                                    │
         │                                    │
         ▼                                    ▼
┌─────────────────┐                 ┌─────────────────┐
│                 │                 │                 │
│  Browser/Client │                 │    MongoDB      │
│                 │                 │   Database      │
└─────────────────┘                 └─────────────────┘
```

### **Frontend Architecture**
```
app/
├── layout.tsx              # Root layout with providers
├── page.tsx               # Homepage
├── auth/
│   ├── login/page.tsx     # Login page
│   └── register/page.tsx  # Registration page
├── products/
│   └── [id]/page.tsx      # Dynamic product pages
├── dashboard/page.tsx     # User dashboard
└── admin/page.tsx         # Admin dashboard

components/
├── layout/
│   ├── Navbar.tsx         # Navigation bar
│   └── Footer.tsx         # Footer component
├── home/
│   ├── HeroSection.tsx    # Landing hero
│   ├── CategoryGrid.tsx   # Product categories
│   ├── FeaturedProducts.tsx
│   ├── DeliveryFeatures.tsx
│   ├── ProductCarousel.tsx
│   └── NewsletterSignup.tsx
└── cart/
    └── CartDrawer.tsx     # Shopping cart drawer

contexts/
├── AuthContext.tsx        # Authentication state
├── CartContext.tsx        # Shopping cart state
└── ThemeContext.tsx       # Dark/Light mode
```

### **Backend Architecture**
```
backend/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env                   # Environment variables
└── static/
    └── images/
        └── products/      # AI-generated images
```

---

## 🚀 **GETTING STARTED**

### **Prerequisites**
- Node.js 18+ and npm/yarn
- Python 3.8+
- MongoDB (optional, uses in-memory storage by default)

### **Installation**

#### **1. Clone or Set Up Project**
```bash
# Your project is already set up!
# Files are in current directory
```

#### **2. Backend Setup**
```bash
cd backend
pip install -r requirements.txt

# Start Flask server
python app.py
```

#### **3. Frontend Setup**
```bash
cd frontend
npm install

# Start Next.js development server
npm run dev
```

#### **4. Access Your Application**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Initialize Sample Data:** http://localhost:5000/api/init-data

### **Environment Configuration**

#### **Backend (.env)**
```env
FLASK_APP=app.py
FLASK_ENV=development
FLASK_DEBUG=True
JWT_SECRET_KEY=your-super-secret-jwt-key
MONGODB_URI=mongodb://localhost:27017/shopy4kart
UPLOAD_FOLDER=static/images/products
MAX_CONTENT_LENGTH=16777216
```

#### **Frontend (next.config.js)**
```javascript
module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['localhost', '127.0.0.1'],
    unoptimized: true
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*',
      },
    ]
  }
}
```

---

## 📡 **API DOCUMENTATION**

### **Base URL**
```
http://localhost:5000/api
```

### **Authentication Endpoints**

#### **Register User**
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "access_token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### **Login User**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### **Product Endpoints**

#### **Get Products**
```http
GET /api/products
Query Parameters:
- category (string): Filter by category
- search (string): Search in title/description
- min_price (number): Minimum price filter
- max_price (number): Maximum price filter
- sort_by (string): Sort field
- page (number): Page number (default: 1)
- per_page (number): Items per page (default: 12)
```

**Response:**
```json
{
  "products": [
    {
      "_id": "product_id",
      "title": "iPhone 15 Pro Max",
      "description": "Latest Apple iPhone...",
      "category": "Electronics",
      "price": 1199.99,
      "original_price": 1299.99,
      "stock": 50,
      "image_url": "/static/images/products/image.png",
      "rating": 4.5,
      "reviews_count": 150,
      "discount_percentage": 8
    }
  ],
  "total": 25,
  "page": 1,
  "per_page": 12,
  "total_pages": 3
}
```

#### **Get Single Product**
```http
GET /api/products/{id}
```

#### **Create Product (Auth Required)**
```http
POST /api/products
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "title": "New Product",
  "description": "Product description",
  "category": "Electronics",
  "price": 99.99,
  "stock": 100,
  "discount_percentage": 10
}
```

### **Cart Endpoints**

#### **Get Cart**
```http
GET /api/cart
Authorization: Bearer jwt_token
```

#### **Add to Cart**
```http
POST /api/cart/add
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "product_id": "product_id",
  "quantity": 2
}
```

#### **Update Cart Item**
```http
PUT /api/cart/update/{product_id}
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "quantity": 3
}
```

#### **Remove from Cart**
```http
DELETE /api/cart/remove/{product_id}
Authorization: Bearer jwt_token
```

#### **Clear Cart**
```http
DELETE /api/cart/clear
Authorization: Bearer jwt_token
```

### **Order Endpoints**

#### **Create Order**
```http
POST /api/orders
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "shipping_address": "123 Main St, City, State 12345",
  "payment_method": "card"
}
```

#### **Get User Orders**
```http
GET /api/orders
Authorization: Bearer jwt_token
```

### **Utility Endpoints**

#### **Get Categories**
```http
GET /api/categories
```

#### **Initialize Sample Data**
```http
POST /api/init-data
```

---

## 🧩 **FRONTEND COMPONENTS**

### **Layout Components**

#### **Navbar**
```tsx
// File: components/layout/Navbar.tsx
// Features: Search, cart, user menu, theme toggle
// Props: None (uses contexts)

import { useAuth, useCart, useTheme } from '@/contexts'

const Navbar = () => {
  // Component implementation
}
```

#### **Footer**
```tsx
// File: components/layout/Footer.tsx
// Features: Links, contact info, social media
// Props: None

const Footer = () => {
  // Component implementation
}
```

### **Home Page Components**

#### **HeroSection**
```tsx
// File: components/home/HeroSection.tsx
// Features: Animated hero, floating cards, CTA buttons
// Props: None

const HeroSection = () => {
  // Animated hero with Framer Motion
}
```

#### **CategoryGrid**
```tsx
// File: components/home/CategoryGrid.tsx
// Features: Category cards with hover effects
// Props: None (fetches categories internally)

const CategoryGrid = () => {
  // Category display logic
}
```

#### **FeaturedProducts**
```tsx
// File: components/home/FeaturedProducts.tsx
// Features: Product grid, add to cart, wishlist
// Props: None (fetches products internally)

const FeaturedProducts = () => {
  // Product showcase logic
}
```

### **Cart Components**

#### **CartDrawer**
```tsx
// File: components/cart/CartDrawer.tsx
// Features: Slide-out cart, quantity controls, checkout
// Props: None (uses CartContext)

const CartDrawer = () => {
  const { items, total, isOpen, toggleCart } = useCart()
  // Cart drawer implementation
}
```

### **Context Providers**

#### **AuthContext**
```tsx
// File: contexts/AuthContext.tsx
// State: isAuthenticated, user, loading
// Actions: login, register, logout, checkAuth

const { isAuthenticated, user, login, logout } = useAuth()
```

#### **CartContext**
```tsx
// File: contexts/CartContext.tsx
// State: items, total, loading, isOpen
// Actions: addToCart, removeFromCart, updateQuantity, toggleCart

const { items, total, addToCart, toggleCart } = useCart()
```

#### **ThemeContext**
```tsx
// File: contexts/ThemeContext.tsx
// State: theme ('light' | 'dark')
// Actions: toggleTheme

const { theme, toggleTheme } = useTheme()
```

---

## ⚙️ **BACKEND SERVICES**

### **Flask Application Structure**

#### **Main Application (app.py)**
```python
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, create_access_token

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = 'your-secret-key'
jwt = JWTManager(app)
CORS(app)

# Database connection
client = pymongo.MongoClient("mongodb://localhost:27017/")
db = client["shopy4kart"]
```

#### **AI Image Generation**
```python
def generate_product_image(product_name, category):
    """Generate AI product images with gradients and text overlay"""
    # Creates gradient backgrounds based on category
    # Adds product name as text overlay
    # Saves as PNG file
    # Returns image URL
```

#### **Authentication Helpers**
```python
def serialize_doc(doc):
    """Convert MongoDB ObjectId to string"""
    if doc:
        doc['_id'] = str(doc['_id'])
    return doc

@app.route('/api/auth/register', methods=['POST'])
def register():
    # User registration logic
    # Password hashing
    # JWT token creation
```

### **Database Collections**

#### **Users Collection**
```python
users_collection = db["users"]

# Schema:
{
  "_id": ObjectId,
  "username": str,
  "email": str,
  "password": str,  # hashed
  "address": str,
  "phone": str,
  "created_at": datetime,
  "orders": [],
  "wishlist": []
}
```

#### **Products Collection**
```python
products_collection = db["products"]

# Schema:
{
  "_id": ObjectId,
  "title": str,
  "description": str,
  "category": str,
  "price": float,
  "original_price": float,
  "stock": int,
  "image_url": str,
  "rating": float,
  "reviews_count": int,
  "discount_percentage": int,
  "tags": [str],
  "created_at": datetime
}
```

#### **Cart Collection**
```python
cart_collection = db["cart"]

# Schema:
{
  "_id": ObjectId,
  "user_id": str,
  "items": [
    {
      "product_id": str,
      "quantity": int,
      "price": float
    }
  ],
  "total": float,
  "updated_at": datetime
}
```

---

## 🔐 **AUTHENTICATION**

### **JWT Token Flow**
```
1. User registers/logs in
2. Server generates JWT token
3. Token stored in browser cookies
4. Token sent in Authorization header
5. Server validates token for protected routes
```

### **Token Structure**
```python
# JWT Payload
{
  "identity": "user_id",
  "iat": timestamp,
  "exp": timestamp,
  "type": "access"
}
```

### **Frontend Token Handling**
```typescript
// API interceptor automatically adds token
api.interceptors.request.use((config) => {
  const token = Cookies.get('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### **Protected Routes**
```python
@app.route('/api/protected-route')
@jwt_required()
def protected():
    current_user_id = get_jwt_identity()
    # Route logic
```

---

## 🌐 **DEPLOYMENT GUIDE**

### **Frontend Deployment (Vercel)**

#### **1. Prepare for Deployment**
```bash
# Update next.config.js for production
module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://your-backend-url.com/api/:path*',
      },
    ]
  }
}
```

#### **2. Deploy to Vercel**
```bash
npm install -g vercel
vercel login
vercel --prod
```

#### **3. Environment Variables**
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

### **Backend Deployment (Heroku)**

#### **1. Create Heroku App**
```bash
pip install gunicorn
echo "web: gunicorn app:app" > Procfile
```

#### **2. Deploy**
```bash
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

#### **3. Environment Variables**
```bash
heroku config:set FLASK_ENV=production
heroku config:set JWT_SECRET_KEY=your-production-secret
heroku config:set MONGODB_URI=your-mongodb-atlas-uri
```

### **Database (MongoDB Atlas)**

#### **1. Create Cluster**
- Visit MongoDB Atlas
- Create free cluster
- Set up database user
- Whitelist IP addresses

#### **2. Update Connection String**
```python
MONGODB_URI = "mongodb+srv://username:password@cluster.mongodb.net/shopy4kart"
```

---

## 🎨 **CUSTOMIZATION GUIDE**

### **Styling Customization**

#### **Colors (tailwind.config.js)**
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',   // Light blue
          500: '#3b82f6',  // Main blue
          600: '#2563eb',  // Dark blue
          900: '#1e3a8a',  // Darkest blue
        },
        // Add your brand colors
        brand: {
          500: '#your-color',
        }
      }
    }
  }
}
```

#### **Fonts**
```javascript
// tailwind.config.js
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  display: ['Your-Font', 'serif'],
}

// globals.css
@import url('https://fonts.googleapis.com/css2?family=Your-Font');
```

### **Animation Customization**

#### **Add Custom Animations**
```javascript
// tailwind.config.js
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.5s ease-out',
  'your-animation': 'yourKeyframes 1s ease-in-out',
},
keyframes: {
  yourKeyframes: {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
    '100%': { transform: 'scale(1)' },
  }
}
```

### **Component Customization**

#### **Product Card Styling**
```tsx
// Customize in components/home/FeaturedProducts.tsx
const customStyles = {
  card: "bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl",
  image: "w-full h-48 object-cover group-hover:scale-110 transition-transform",
  title: "text-lg font-semibold text-gray-900 dark:text-white"
}
```

### **Backend Customization**

#### **Add New API Endpoints**
```python
@app.route('/api/custom-endpoint', methods=['GET'])
def custom_endpoint():
    try:
        # Your custom logic
        return jsonify({"message": "Custom response"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
```

#### **Modify AI Image Generation**
```python
def generate_product_image(product_name, category):
    # Customize image generation
    # Add logos, different styles, etc.
    # Return image path
```

---

## 🔧 **TROUBLESHOOTING**

### **Common Issues**

#### **Backend Issues**

**Issue: MongoDB Connection Error**
```
Error: No connection could be made because the target machine actively refused it
```
**Solution:**
```python
# Use in-memory storage for development
# Or install MongoDB locally
# Or use MongoDB Atlas connection string
```

**Issue: Port Already in Use**
```
Error: Address already in use
```
**Solution:**
```bash
# Kill process using port
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Or use different port
app.run(port=5001)
```

#### **Frontend Issues**

**Issue: Module Not Found**
```
Error: Cannot resolve module
```
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Issue: API Connection Failed**
```
Error: Network Error
```
**Solution:**
```javascript
// Check API URL in next.config.js
// Ensure backend is running
// Check CORS configuration
```

#### **Authentication Issues**

**Issue: JWT Token Invalid**
```
Error: Token has expired
```
**Solution:**
```typescript
// Clear expired tokens
Cookies.remove('token')
// Redirect to login
window.location.href = '/auth/login'
```

### **Development Tips**

#### **Debugging**
```bash
# Backend debugging
python app.py  # Check console for errors

# Frontend debugging
npm run dev  # Check browser console
```

#### **Database Issues**
```python
# Reset database
db.products.drop()
db.users.drop()
# Re-initialize with /api/init-data
```

#### **Performance Optimization**
```typescript
// Add loading states
const [loading, setLoading] = useState(true)

// Optimize images
<img loading="lazy" src={...} />

// Use React.memo for expensive components
export default React.memo(Component)
```

---

## 📈 **PERFORMANCE & MONITORING**

### **Frontend Optimization**
```typescript
// Code splitting
const LazyComponent = lazy(() => import('./Component'))

// Image optimization
import Image from 'next/image'
<Image src={...} width={300} height={200} />

// Bundle analysis
npm run build
npm run analyze
```

### **Backend Optimization**
```python
# Database indexing
db.products.create_index([("title", "text"), ("description", "text")])
db.products.create_index("category")

# Caching
from flask_caching import Cache
cache = Cache(app)

@cache.memoize(timeout=300)
def get_products():
    # Cached for 5 minutes
```

### **Monitoring**
```javascript
// Add Google Analytics
// Add error tracking (Sentry)
// Monitor API performance
// Track user interactions
```

---

## 🎯 **BEST PRACTICES**

### **Code Organization**
- Use TypeScript for type safety
- Implement proper error handling
- Follow React/Next.js conventions
- Use meaningful component names
- Write self-documenting code

### **Security**
- Never expose API keys in frontend
- Use HTTPS in production
- Validate all user inputs
- Implement rate limiting
- Use secure JWT secrets

### **Performance**
- Optimize images and assets
- Implement lazy loading
- Use proper caching strategies
- Monitor bundle sizes
- Optimize database queries

### **User Experience**
- Implement loading states
- Provide clear error messages
- Ensure mobile responsiveness
- Test with real users
- Follow accessibility guidelines

---

## 🚀 **CONCLUSION**

Your Shopy4Kart platform is now fully documented and ready for production! This documentation covers everything from basic setup to advanced customization and deployment strategies.

**Key Takeaways:**
- ✅ Complete architecture understanding
- ✅ API reference for all endpoints
- ✅ Component documentation
- ✅ Deployment strategies
- ✅ Customization guides
- ✅ Troubleshooting solutions

**Next Steps:**
1. Deploy to production
2. Add payment integration
3. Implement analytics
4. Add more features
5. Scale the application

**Need help with any specific aspect? This documentation should have you covered! 📚✨**