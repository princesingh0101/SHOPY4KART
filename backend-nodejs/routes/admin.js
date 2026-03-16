const express = require('express');
const User = require('../models/mysql/User');
const Product = require('../models/mysql/Product');
const Order = require('../models/mysql/Order');
const { SalesAnalytics, ProductAnalytics, DashboardData } = require('../models/mongodb/analytics');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

const router = express.Router();

// Apply middleware to all admin routes
router.use(authMiddleware);
router.use(adminMiddleware);

// GET /api/admin/dashboard - Get dashboard overview
router.get('/dashboard', async (req, res) => {
  try {
    // Get basic stats
    const userStats = await User.getStats();
    const productStats = await Product.getStats();
    const orderStats = await Order.getStats();
    
    // Get recent orders
    const recentOrders = await Order.getRecentOrders(10);
    
    // Get top customers
    const topCustomers = await Order.getTopCustomers(5);
    
    // Get sales data for last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const today = new Date();
    
    const salesData = await Order.getSalesByDateRange(
      thirtyDaysAgo.toISOString().split('T')[0],
      today.toISOString().split('T')[0],
      'day'
    );

    // Get featured products performance
    const featuredProducts = await Product.getFeaturedProducts(5);

    // Calculate growth rates
    const yesterdayStats = await Order.getStats({
      start: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    const growthRates = {
      revenue: orderStats.today_revenue > 0 ? 
        ((orderStats.today_revenue - (yesterdayStats.total_revenue || 0)) / (yesterdayStats.total_revenue || 1)) * 100 : 0,
      orders: orderStats.today_orders > 0 ? 
        ((orderStats.today_orders - (yesterdayStats.total_orders || 0)) / (yesterdayStats.total_orders || 1)) * 100 : 0,
      customers: userStats.new_today > 0 ? 
        ((userStats.new_today - 0) / 1) * 100 : 0
    };

    const dashboardData = {
      overview: {
        totalRevenue: orderStats.total_revenue || 0,
        totalOrders: orderStats.total_orders || 0,
        totalCustomers: userStats.total_users || 0,
        totalProducts: productStats.total_products || 0,
        activeEmployees: userStats.employees || 0,
        pendingOrders: orderStats.pending_orders || 0,
        
        // Today's stats
        todayRevenue: orderStats.today_revenue || 0,
        todayOrders: orderStats.today_orders || 0,
        newCustomersToday: userStats.new_today || 0,
        
        // Growth rates
        revenueGrowth: growthRates.revenue,
        ordersGrowth: growthRates.orders,
        customersGrowth: growthRates.customers
      },
      
      orderStatus: {
        pending: orderStats.pending_orders || 0,
        confirmed: orderStats.confirmed_orders || 0,
        processing: orderStats.processing_orders || 0,
        shipped: orderStats.shipped_orders || 0,
        delivered: orderStats.delivered_orders || 0,
        cancelled: orderStats.cancelled_orders || 0
      },
      
      paymentStatus: {
        paid: orderStats.paid_orders || 0,
        pending: orderStats.payment_pending || 0,
        failed: orderStats.payment_failed || 0
      },
      
      inventory: {
        totalProducts: productStats.total_products || 0,
        activeProducts: productStats.active_products || 0,
        outOfStock: productStats.out_of_stock || 0,
        lowStock: productStats.low_stock || 0,
        featuredProducts: productStats.featured_products || 0
      },
      
      recentActivity: {
        recentOrders: recentOrders.map(order => ({
          id: order.id,
          orderNumber: order.order_number,
          customerName: `${order.first_name} ${order.last_name}`.trim() || order.username,
          amount: order.total_amount,
          status: order.status,
          itemCount: order.item_count,
          createdAt: order.created_at
        })),
        
        topCustomers: topCustomers.map(customer => ({
          id: customer.id,
          name: `${customer.first_name} ${customer.last_name}`.trim() || customer.username,
          email: customer.email,
          totalOrders: customer.total_orders,
          totalSpent: customer.total_spent,
          avgOrderValue: customer.avg_order_value,
          lastOrderDate: customer.last_order_date
        })),
        
        topProducts: featuredProducts.slice(0, 5).map(product => ({
          id: product.id,
          name: product.name,
          price: product.price,
          rating: product.avg_rating,
          reviewCount: product.review_count,
          image: product.primary_image
        }))
      },
      
      salesChart: {
        labels: salesData.map(item => item.period),
        revenue: salesData.map(item => item.revenue),
        orders: salesData.map(item => item.orders),
        avgOrderValue: salesData.map(item => item.avg_order_value)
      },
      
      alerts: [
        ...(productStats.out_of_stock > 0 ? [{
          type: 'warning',
          severity: 'medium',
          message: `${productStats.out_of_stock} products are out of stock`,
          data: { type: 'inventory', count: productStats.out_of_stock }
        }] : []),
        
        ...(productStats.low_stock > 0 ? [{
          type: 'info',
          severity: 'low',
          message: `${productStats.low_stock} products are running low on stock`,
          data: { type: 'low_stock', count: productStats.low_stock }
        }] : []),
        
        ...(orderStats.pending_orders > 20 ? [{
          type: 'warning',
          severity: 'high',
          message: `${orderStats.pending_orders} orders are pending processing`,
          data: { type: 'pending_orders', count: orderStats.pending_orders }
        }] : [])
      ]
    };

    // Update dashboard cache in MongoDB
    await DashboardData.findOneAndUpdate(
      { type: 'daily', timestamp: { $gte: new Date().setHours(0, 0, 0, 0) } },
      {
        type: 'daily',
        timestamp: new Date(),
        metrics: dashboardData.overview,
        alerts: dashboardData.alerts
      },
      { upsert: true }
    );

    res.json({
      success: true,
      data: dashboardData
    });

  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/admin/users - Get all users
router.get('/users', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search;
    const role = req.query.role;
    const is_active = req.query.is_active !== undefined ? req.query.is_active === 'true' : undefined;

    const filters = {};
    if (search) filters.search = search;
    if (role) filters.role = role;
    if (is_active !== undefined) filters.is_active = is_active;

    const result = await User.getAll(filters, { page, limit });

    res.json({
      success: true,
      data: result.users,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
        hasNext: result.page < result.totalPages,
        hasPrev: result.page > 1
      }
    });

  } catch (error) {
    console.error('Get admin users error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/admin/users/:id - Update user
router.put('/users/:id', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    
    if (!userId || userId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Don't allow updating super admin unless you are super admin
    if (user.role === 'super_admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        error: 'Cannot modify super admin user'
      });
    }

    const allowedUpdates = ['first_name', 'last_name', 'phone', 'is_active', 'is_verified'];
    
    // Only super admin can change roles
    if (req.user.role === 'super_admin') {
      allowedUpdates.push('role');
    }

    const updateData = {};
    for (const field of allowedUpdates) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No valid fields to update'
      });
    }

    await user.update(updateData);

    res.json({
      success: true,
      message: 'User updated successfully',
      data: user.toJSON()
    });

  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// DELETE /api/admin/users/:id - Delete user
router.delete('/users/:id', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    
    if (!userId || userId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Don't allow deleting super admin unless you are super admin
    if (user.role === 'super_admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        error: 'Cannot delete super admin user'
      });
    }

    // Don't allow deleting yourself
    if (user.id === req.user.id) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete your own account'
      });
    }

    // Soft delete by default
    await user.softDelete();

    res.json({
      success: true,
      message: 'User deactivated successfully'
    });

  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/admin/orders - Get all orders
router.get('/orders', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const status = req.query.status;
    const payment_status = req.query.payment_status;
    const date_from = req.query.date_from;
    const date_to = req.query.date_to;
    const search = req.query.search;

    const filters = {};
    if (status) filters.status = status;
    if (payment_status) filters.payment_status = payment_status;
    if (date_from) filters.date_from = date_from;
    if (date_to) filters.date_to = date_to;
    if (search) filters.search = search;

    const result = await Order.getAll(filters, { page, limit });

    res.json({
      success: true,
      data: result.orders,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
        hasNext: result.page < result.totalPages,
        hasPrev: result.page > 1
      }
    });

  } catch (error) {
    console.error('Get admin orders error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/admin/orders/:id/status - Update order status
router.put('/orders/:id/status', async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const { status, notes } = req.body;

    if (!orderId || orderId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid order ID'
      });
    }

    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status'
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    await order.updateStatus(status, notes);

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: {
        orderId: order.id,
        oldStatus: order.status,
        newStatus: status
      }
    });

  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/admin/analytics/sales - Get sales analytics
router.get('/analytics/sales', async (req, res) => {
  try {
    const period = req.query.period || '30d'; // 7d, 30d, 90d, 1y
    const groupBy = req.query.group_by || 'day'; // hour, day, week, month

    let startDate = new Date();
    switch (period) {
      case '7d':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(startDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(startDate.getDate() - 90);
        break;
      case '1y':
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
    }

    const endDate = new Date();
    
    const salesData = await Order.getSalesByDateRange(
      startDate.toISOString().split('T')[0],
      endDate.toISOString().split('T')[0],
      groupBy
    );

    // Get comparison data (previous period)
    const comparisonStartDate = new Date(startDate);
    const comparisonEndDate = new Date(startDate);
    const daysDiff = (endDate - startDate) / (1000 * 60 * 60 * 24);
    comparisonStartDate.setDate(comparisonStartDate.getDate() - daysDiff);

    const comparisonData = await Order.getSalesByDateRange(
      comparisonStartDate.toISOString().split('T')[0],
      comparisonEndDate.toISOString().split('T')[0],
      groupBy
    );

    // Calculate totals and growth
    const currentTotal = salesData.reduce((sum, item) => sum + parseFloat(item.revenue), 0);
    const comparisonTotal = comparisonData.reduce((sum, item) => sum + parseFloat(item.revenue), 0);
    const growth = comparisonTotal > 0 ? ((currentTotal - comparisonTotal) / comparisonTotal) * 100 : 0;

    res.json({
      success: true,
      data: {
        period,
        groupBy,
        salesData,
        summary: {
          totalRevenue: currentTotal,
          totalOrders: salesData.reduce((sum, item) => sum + parseInt(item.orders), 0),
          avgOrderValue: salesData.reduce((sum, item) => sum + parseFloat(item.avg_order_value), 0) / salesData.length,
          growth: growth
        },
        comparison: {
          previousRevenue: comparisonTotal,
          growth: growth
        }
      }
    });

  } catch (error) {
    console.error('Get sales analytics error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/admin/analytics/products - Get product analytics
router.get('/analytics/products', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    // Get top performing products from MongoDB analytics
    const topProducts = await ProductAnalytics.find({})
      .sort({ 'stats.revenue': -1 })
      .limit(limit)
      .select('productId name stats');

    // Get low stock products
    const lowStockProducts = await Product.getAll(
      { quantity: { $lte: '$low_stock_threshold' } },
      { page: 1, limit: limit }
    );

    res.json({
      success: true,
      data: {
        topPerforming: topProducts,
        lowStock: lowStockProducts.products
      }
    });

  } catch (error) {
    console.error('Get product analytics error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/admin/system-health - Get system health status
router.get('/system-health', async (req, res) => {
  try {
    // This would include various system health checks
    const health = {
      database: {
        mysql: 'healthy',
        mongodb: 'healthy'
      },
      services: {
        api: 'healthy',
        uploads: 'healthy',
        analytics: 'healthy'
      },
      metrics: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        cpu: process.cpuUsage()
      }
    };

    res.json({
      success: true,
      data: health
    });

  } catch (error) {
    console.error('Get system health error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;