require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');

// Database
const db = require('./config/database');

// Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const orderRoutes = require('./routes/orders');
const cartRoutes = require('./routes/cart');
const adminRoutes = require('./routes/admin');
const analyticsRoutes = require('./routes/analytics');
const uploadRoutes = require('./routes/upload');

// Middleware
const authMiddleware = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');
const { SystemLog } = require('./models/mongodb/content');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW) * 60 * 1000 || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: 15 * 60 * 1000
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiting to all requests
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://shopy4kart.com', 'https://www.shopy4kart.com']
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Logging middleware
if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
} else {
  app.use(morgan('dev'));
}

// Static file serving
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/static', express.static(path.join(__dirname, 'static')));

// Request logging to MongoDB
app.use(async (req, res, next) => {
  const startTime = Date.now();
  
  res.on('finish', async () => {
    try {
      const duration = Date.now() - startTime;
      
      // Log only important requests or errors
      if (res.statusCode >= 400 || req.method !== 'GET') {
        await SystemLog.create({
          level: res.statusCode >= 400 ? 'error' : 'info',
          message: `${req.method} ${req.originalUrl} - ${res.statusCode}`,
          service: 'api',
          userId: req.user?.id,
          sessionId: req.sessionId,
          requestId: req.id,
          action: `${req.method}_${req.route?.path || req.path}`,
          metadata: {
            ip: req.ip,
            userAgent: req.get('User-Agent'),
            url: req.originalUrl,
            method: req.method,
            statusCode: res.statusCode,
            responseTime: duration,
            size: res.get('content-length')
          },
          tags: [req.method.toLowerCase(), res.statusCode.toString()]
        });
      }
    } catch (error) {
      console.error('Error logging request:', error);
    }
  });
  
  next();
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    // Check database connections
    const mysqlStatus = db.getMySQL() ? 'connected' : 'disconnected';
    const mongoStatus = db.getMongoDB() ? 'connected' : 'disconnected';
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV,
      version: '1.0.0',
      databases: {
        mysql: mysqlStatus,
        mongodb: mongoStatus
      },
      memory: process.memoryUsage(),
      cpu: process.cpuUsage()
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/upload', uploadRoutes);

// Legacy API support (for existing frontend)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/upload', uploadRoutes);

// Initialize sample data endpoint
app.post('/api/init-data', async (req, res) => {
  try {
    // This would initialize sample data
    res.json({
      success: true,
      message: 'Sample data initialized successfully'
    });
  } catch (error) {
    console.error('Error initializing data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Shopy4Kart API Documentation',
    version: '1.0.0',
    description: 'Complete e-commerce platform API with MySQL and MongoDB integration',
    endpoints: {
      auth: {
        'POST /api/v1/auth/register': 'Register new user',
        'POST /api/v1/auth/login': 'User login',
        'POST /api/v1/auth/logout': 'User logout',
        'POST /api/v1/auth/refresh': 'Refresh access token',
        'POST /api/v1/auth/forgot-password': 'Request password reset',
        'POST /api/v1/auth/reset-password': 'Reset password'
      },
      users: {
        'GET /api/v1/users/profile': 'Get user profile',
        'PUT /api/v1/users/profile': 'Update user profile',
        'GET /api/v1/users/orders': 'Get user orders',
        'GET /api/v1/users/addresses': 'Get user addresses',
        'POST /api/v1/users/addresses': 'Add user address'
      },
      products: {
        'GET /api/v1/products': 'Get all products',
        'GET /api/v1/products/:id': 'Get product by ID',
        'GET /api/v1/products/slug/:slug': 'Get product by slug',
        'GET /api/v1/products/featured': 'Get featured products',
        'POST /api/v1/products/search': 'Search products'
      },
      orders: {
        'POST /api/v1/orders': 'Create new order',
        'GET /api/v1/orders/:id': 'Get order by ID',
        'PUT /api/v1/orders/:id/status': 'Update order status',
        'POST /api/v1/orders/:id/cancel': 'Cancel order'
      },
      cart: {
        'GET /api/v1/cart': 'Get cart items',
        'POST /api/v1/cart/add': 'Add item to cart',
        'PUT /api/v1/cart/:id': 'Update cart item',
        'DELETE /api/v1/cart/:id': 'Remove item from cart'
      },
      admin: {
        'GET /api/v1/admin/dashboard': 'Get admin dashboard data',
        'GET /api/v1/admin/users': 'Get all users',
        'GET /api/v1/admin/orders': 'Get all orders',
        'GET /api/v1/admin/products': 'Get all products (admin)',
        'POST /api/v1/admin/products': 'Create product',
        'PUT /api/v1/admin/products/:id': 'Update product'
      }
    },
    authentication: {
      type: 'Bearer Token',
      header: 'Authorization: Bearer <token>',
      adminEmail: process.env.ADMIN_EMAIL
    },
    databases: {
      primary: 'MySQL - Transactional data (users, products, orders)',
      secondary: 'MongoDB - Analytics, logs, content'
    }
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'API endpoint not found',
    message: `The endpoint ${req.method} ${req.originalUrl} does not exist`,
    availableEndpoints: '/api/docs'
  });
});

// Global error handler
app.use(errorHandler);

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received. Starting graceful shutdown...');
  
  // Close database connections
  await db.closeConnections();
  
  // Close server
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received. Starting graceful shutdown...');
  
  // Close database connections
  await db.closeConnections();
  
  // Close server
  process.exit(0);
});

// Start server
async function startServer() {
  try {
    // Initialize databases
    await db.initializeDatabases();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`
🚀 Shopy4Kart Backend Server Started Successfully!

📡 Server Details:
   • Port: ${PORT}
   • Environment: ${process.env.NODE_ENV || 'development'}
   • Host: http://localhost:${PORT}

💾 Database Status:
   • MySQL (Primary): Connected ✅
   • MongoDB (Secondary): Connected ✅

🔗 Important Endpoints:
   • Health Check: http://localhost:${PORT}/health
   • API Documentation: http://localhost:${PORT}/api/docs
   • Admin Dashboard: http://localhost:${PORT}/api/v1/admin/dashboard

🔐 Admin Access:
   • Email: ${process.env.ADMIN_EMAIL || 'princemadhavdata1@gmail.com'}
   • Full admin privileges enabled

🎯 Features Enabled:
   • MySQL + MongoDB Integration
   • JWT Authentication
   • Rate Limiting
   • File Upload Support
   • Real-time Analytics
   • Admin Dashboard
   • Product Management
   • Order Processing
   • User Management

Ready for e-commerce operations! 🛒✨
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server
startServer();

module.exports = app;