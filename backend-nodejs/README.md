# Shopy4Kart Backend - Node.js with MySQL & MongoDB

A complete e-commerce backend solution with dual database architecture for optimal performance and analytics.

## 🏗️ Architecture Overview

### Primary Database (MySQL)
- **Users & Authentication**: User accounts, roles, authentication
- **Products**: Product catalog, categories, brands, inventory
- **Orders**: Transaction data, order processing, payments
- **Relationships**: Foreign keys, ACID compliance for transactions

### Secondary Database (MongoDB)
- **Analytics**: User behavior, product analytics, sales metrics
- **Content**: Reviews, blogs, FAQs, notifications
- **Logs**: System logs, error tracking, audit trails
- **Real-time Data**: Dashboard metrics, search analytics

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MySQL 8.0+
- MongoDB 5.0+
- Redis (optional, for caching)

### Installation

1. **Clone and Setup**
```bash
cd backend-nodejs
npm install
```

2. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. **Setup Databases**
```bash
# Create MySQL database
mysql -u root -p -e "CREATE DATABASE shopy4kart;"

# Start MongoDB (make sure it's running)
mongod

# Run setup script
npm run setup
```

4. **Start Development Server**
```bash
npm run dev
```

## 📊 Database Schema

### MySQL Tables
- `users` - User accounts and profiles
- `products` - Product catalog
- `categories` - Product categories
- `brands` - Product brands
- `orders` - Order transactions
- `order_items` - Order line items
- `cart_items` - Shopping cart
- `addresses` - User addresses
- `inventory_logs` - Inventory tracking
- `product_reviews` - Product reviews
- `wishlists` - User wishlists
- `coupons` - Discount coupons

### MongoDB Collections
- `user_activities` - User behavior tracking
- `product_analytics` - Product performance data
- `sales_analytics` - Sales metrics
- `search_analytics` - Search behavior
- `customer_journeys` - User journey mapping
- `dashboard_data` - Real-time dashboard cache
- `product_reviews_content` - Rich review content
- `blog_posts` - Blog and content management
- `notifications` - User notifications
- `system_logs` - Application logs

## 🔐 Authentication & Authorization

### Admin Access
- **Super Admin Email**: `princemadhavdata1@gmail.com`
- **Default Password**: `Admin@123`
- **Roles**: `customer`, `admin`, `super_admin`, `employee`

### JWT Security
- Access tokens expire in 7 days
- Refresh tokens expire in 30 days
- Secure password hashing with bcrypt
- Rate limiting protection

## 🛠️ API Endpoints

### Authentication
```
POST /api/v1/auth/register     # User registration
POST /api/v1/auth/login        # User login
POST /api/v1/auth/refresh      # Token refresh
POST /api/v1/auth/logout       # User logout
GET  /api/v1/auth/me          # Get current user
```

### Products
```
GET  /api/v1/products         # List products
GET  /api/v1/products/:id     # Get product
GET  /api/v1/products/featured # Featured products
POST /api/v1/products/search  # Search products
POST /api/v1/products         # Create product (admin)
PUT  /api/v1/products/:id     # Update product (admin)
```

### Orders
```
POST /api/v1/orders           # Create order
GET  /api/v1/orders           # User orders
GET  /api/v1/orders/:id       # Get order
PUT  /api/v1/orders/:id/cancel # Cancel order
GET  /api/v1/orders/:num/track # Track order
```

### Cart
```
GET  /api/v1/cart             # Get cart
POST /api/v1/cart/add         # Add to cart
PUT  /api/v1/cart/:id         # Update cart item
DELETE /api/v1/cart/:id       # Remove from cart
```

### Admin
```
GET  /api/v1/admin/dashboard  # Admin dashboard
GET  /api/v1/admin/users      # User management
GET  /api/v1/admin/orders     # Order management
GET  /api/v1/admin/analytics  # Analytics data
```

## 📈 Analytics & Monitoring

### Real-time Tracking
- User activity monitoring
- Product view analytics
- Sales performance metrics
- Search behavior analysis

### Dashboard Metrics
- Revenue and growth rates
- Order status tracking
- Inventory management
- Customer insights

### Performance Monitoring
- API response times
- Database query performance
- Error tracking and alerts
- System health monitoring

## 🔧 Development Scripts

```bash
npm run dev           # Start development server
npm run start         # Start production server
npm run setup         # Setup databases and seed data
npm run seed          # Seed sample data only
npm run migrate       # Run database migrations
npm test             # Run tests
```

## 🗃️ Sample Data

The setup script includes:
- 5 product categories
- 5 popular brands
- 5 featured products
- Admin user account
- Sample product images
- Basic inventory data

## 🔒 Security Features

- **Rate Limiting**: 100 requests per 15 minutes
- **CORS Protection**: Configured for frontend domains
- **Helmet.js**: Security headers
- **Input Validation**: Joi schema validation
- **SQL Injection Protection**: Parameterized queries
- **XSS Protection**: Input sanitization

## 📦 Dependencies

### Core
- **Express.js**: Web framework
- **MySQL2**: MySQL database driver
- **Mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT tokens

### Utilities
- **Joi**: Input validation
- **multer**: File uploads
- **cors**: CORS handling
- **helmet**: Security headers
- **morgan**: HTTP logging

## 🌐 Environment Configuration

### Development
```env
NODE_ENV=development
PORT=5000
MYSQL_HOST=localhost
MONGODB_URI=mongodb://localhost:27017/shopy4kart
```

### Production
```env
NODE_ENV=production
PORT=5000
MYSQL_HOST=your-mysql-host
MONGODB_URI=mongodb://your-mongo-cluster
```

## 📋 API Documentation

Visit `http://localhost:5000/api/docs` for complete API documentation with examples and schemas.

## 🚨 Health Monitoring

Check system health at `http://localhost:5000/health`

## 🤝 Integration

### Frontend Integration
- CORS configured for React/Next.js
- JWT token authentication
- RESTful API design
- JSON response format

### Third-party Services
- Payment gateway ready
- Email service integration
- File storage support
- Analytics tracking

## 📞 Support

For issues and questions:
- Check API documentation: `/api/docs`
- Review system logs in MongoDB
- Monitor health endpoint: `/health`
- Admin dashboard: `/api/v1/admin/dashboard`

---

**Built for Shopy4Kart** - The fastest e-commerce platform in India! 🛒✨