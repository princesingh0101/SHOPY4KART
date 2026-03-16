const express = require('express');
const Joi = require('joi');
const Order = require('../models/mysql/Order');
const Product = require('../models/mysql/Product');
const { UserActivity, SalesAnalytics } = require('../models/mongodb/analytics');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const createOrderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      product_id: Joi.number().integer().positive().required(),
      quantity: Joi.number().integer().min(1).required(),
      price: Joi.number().min(0).required()
    })
  ).min(1).required(),
  shipping_address: Joi.object({
    first_name: Joi.string().required(),
    last_name: Joi.string().required(),
    address_line1: Joi.string().required(),
    address_line2: Joi.string().allow(''),
    city: Joi.string().required(),
    state: Joi.string().required(),
    postal_code: Joi.string().required(),
    country: Joi.string().default('India'),
    phone: Joi.string().required()
  }).required(),
  billing_address: Joi.object({
    first_name: Joi.string().required(),
    last_name: Joi.string().required(),
    address_line1: Joi.string().required(),
    address_line2: Joi.string().allow(''),
    city: Joi.string().required(),
    state: Joi.string().required(),
    postal_code: Joi.string().required(),
    country: Joi.string().default('India'),
    phone: Joi.string().required()
  }),
  payment_method: Joi.string().valid('cod', 'card', 'upi', 'netbanking', 'wallet').default('cod'),
  notes: Joi.string().allow('').max(500),
  coupon_code: Joi.string()
});

// POST /api/orders - Create new order
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { error, value } = createOrderSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { items, shipping_address, billing_address, payment_method, notes, coupon_code } = value;

    // Validate products and calculate totals
    let subtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product_id);
      
      if (!product) {
        return res.status(400).json({
          success: false,
          error: `Product with ID ${item.product_id} not found`
        });
      }

      if (!product.is_active) {
        return res.status(400).json({
          success: false,
          error: `Product ${product.name} is not available`
        });
      }

      if (!product.isInStock(item.quantity)) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}. Available: ${product.quantity}`
        });
      }

      // Verify price matches
      if (Math.abs(item.price - product.price) > 0.01) {
        return res.status(400).json({
          success: false,
          error: `Price mismatch for ${product.name}`
        });
      }

      subtotal += item.price * item.quantity;
      
      validatedItems.push({
        ...item,
        product_data: {
          name: product.name,
          slug: product.slug,
          sku: product.sku,
          image: product.images?.[0]?.image_url
        }
      });
    }

    // Calculate taxes and shipping
    const taxRate = 0.18; // 18% GST
    const tax_amount = subtotal * taxRate;
    
    // Free shipping over ₹500
    const shipping_amount = subtotal >= 500 ? 0 : 50;
    
    let discount_amount = 0;
    // Apply coupon if provided (simplified logic)
    if (coupon_code) {
      // This would normally check against coupons table
      if (coupon_code === 'FIRST10') {
        discount_amount = subtotal * 0.1; // 10% discount
      }
    }

    const total_amount = subtotal + tax_amount + shipping_amount - discount_amount;

    // Create order
    const orderData = {
      user_id: req.user.id,
      items: validatedItems,
      subtotal,
      tax_amount,
      shipping_amount,
      discount_amount,
      total_amount,
      payment_method,
      shipping_address,
      billing_address: billing_address || shipping_address,
      notes
    };

    const order = await Order.create(orderData);

    // Log user activity
    await UserActivity.create({
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action: 'purchase',
      details: {
        orderId: order.id,
        orderNumber: order.order_number,
        amount: total_amount,
        itemCount: items.length,
        paymentMethod: payment_method
      },
      metadata: {
        ip: req.ip,
        userAgent: req.get('User-Agent')
      }
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/orders - Get user orders
router.get('/', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;

    const filters = { user_id: req.user.id };
    if (status) filters.status = status;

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
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    
    if (!orderId || orderId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid order ID'
      });
    }

    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    // Check if user owns this order (admin can view any order)
    if (order.user_id !== req.user.id && !['admin', 'super_admin'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: order
    });

  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/orders/:id/cancel - Cancel order
router.put('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const { reason } = req.body;
    
    if (!orderId || orderId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid order ID'
      });
    }

    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    // Check if user owns this order
    if (order.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      });
    }

    // Check if order can be cancelled
    if (!order.canBeCancelled()) {
      return res.status(400).json({
        success: false,
        error: 'Order cannot be cancelled at this stage'
      });
    }

    await order.cancel(reason);

    // Log activity
    await UserActivity.create({
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action: 'cancel_order',
      details: {
        orderId: order.id,
        orderNumber: order.order_number,
        reason: reason
      }
    });

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: {
        orderId: order.id,
        status: order.status
      }
    });

  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/orders/:orderNumber/track - Track order by order number
router.get('/:orderNumber/track', async (req, res) => {
  try {
    const { orderNumber } = req.params;
    
    const order = await Order.findByOrderNumber(orderNumber);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    // Create tracking timeline
    const timeline = [
      {
        status: 'pending',
        title: 'Order Placed',
        description: 'Your order has been placed successfully',
        timestamp: order.created_at,
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Order Confirmed',
        description: 'Your order has been confirmed and is being prepared',
        timestamp: order.status === 'confirmed' ? order.updated_at : null,
        completed: ['confirmed', 'processing', 'shipped', 'delivered'].includes(order.status)
      },
      {
        status: 'processing',
        title: 'Processing',
        description: 'Your order is being processed',
        timestamp: order.status === 'processing' ? order.updated_at : null,
        completed: ['processing', 'shipped', 'delivered'].includes(order.status)
      },
      {
        status: 'shipped',
        title: 'Shipped',
        description: 'Your order has been shipped',
        timestamp: order.shipped_at,
        completed: ['shipped', 'delivered'].includes(order.status)
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Your order has been delivered',
        timestamp: order.delivered_at,
        completed: order.status === 'delivered'
      }
    ];

    // Handle cancelled status
    if (order.status === 'cancelled') {
      timeline.push({
        status: 'cancelled',
        title: 'Cancelled',
        description: 'Your order has been cancelled',
        timestamp: order.updated_at,
        completed: true
      });
    }

    res.json({
      success: true,
      data: {
        order: {
          id: order.id,
          orderNumber: order.order_number,
          status: order.status,
          totalAmount: order.total_amount,
          createdAt: order.created_at,
          estimatedDelivery: order.status === 'shipped' ? 
            new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) : null // 2 days from shipping
        },
        timeline
      }
    });

  } catch (error) {
    console.error('Track order error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;