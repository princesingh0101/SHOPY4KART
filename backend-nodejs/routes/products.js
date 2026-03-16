const express = require('express');
const Joi = require('joi');
const Product = require('../models/mysql/Product');
const { ProductAnalytics, UserActivity, SearchAnalytics } = require('../models/mongodb/analytics');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

const router = express.Router();

// Validation schemas
const productSearchSchema = Joi.object({
  q: Joi.string().min(1).max(100),
  category_id: Joi.number().integer().positive(),
  brand_id: Joi.number().integer().positive(),
  price_min: Joi.number().min(0),
  price_max: Joi.number().min(0),
  sort_by: Joi.string().valid('price_asc', 'price_desc', 'name_asc', 'name_desc', 'newest', 'oldest', 'rating'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  in_stock: Joi.boolean()
});

// GET /api/products - Get all products
router.get('/', async (req, res) => {
  try {
    const { error, value } = productSearchSchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { page, limit, ...filters } = value;
    
    const result = await Product.getAll(filters, { page, limit });

    // Log user activity if user is logged in
    if (req.user) {
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'page_view',
        details: {
          page: 'products',
          filters: filters,
          userAgent: req.get('User-Agent'),
          ip: req.ip
        }
      });
    }

    res.json({
      success: true,
      data: result.products,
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
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/featured - Get featured products
router.get('/featured', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 8;
    const products = await Product.getFeaturedProducts(limit);

    res.json({
      success: true,
      data: products
    });

  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/:id - Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (!productId || productId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }

    const product = await Product.findById(productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Get related products
    const relatedProducts = await product.getRelatedProducts(4);
    
    // Get reviews
    const reviews = await product.getReviews(5, 0);

    // Log product view
    if (req.user) {
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'view_product',
        details: {
          productId: product.id,
          productName: product.name,
          category: product.category_name,
          userAgent: req.get('User-Agent'),
          ip: req.ip
        }
      });

      // Update product analytics
      await ProductAnalytics.findOneAndUpdate(
        { productId: product.id },
        {
          $inc: { 'stats.views': 1 },
          $set: {
            name: product.name,
            sku: product.sku,
            category: product.category_name,
            lastUpdated: new Date()
          }
        },
        { upsert: true }
      );
    }

    res.json({
      success: true,
      data: {
        product,
        relatedProducts,
        reviews
      }
    });

  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/slug/:slug - Get product by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    const product = await Product.findBySlug(slug);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Get related products
    const relatedProducts = await product.getRelatedProducts(4);
    
    // Get reviews
    const reviews = await product.getReviews(5, 0);

    // Log product view
    if (req.user) {
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'view_product',
        details: {
          productId: product.id,
          productName: product.name,
          category: product.category_name,
          userAgent: req.get('User-Agent'),
          ip: req.ip
        }
      });

      // Update product analytics
      await ProductAnalytics.findOneAndUpdate(
        { productId: product.id },
        {
          $inc: { 'stats.views': 1 },
          $set: {
            name: product.name,
            sku: product.sku,
            category: product.category_name,
            lastUpdated: new Date()
          }
        },
        { upsert: true }
      );
    }

    res.json({
      success: true,
      data: {
        product,
        relatedProducts,
        reviews
      }
    });

  } catch (error) {
    console.error('Get product by slug error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// POST /api/products/search - Search products
router.post('/search', async (req, res) => {
  try {
    const searchSchema = Joi.object({
      query: Joi.string().required().min(1).max(100),
      filters: Joi.object({
        category_id: Joi.number().integer().positive(),
        brand_id: Joi.number().integer().positive(),
        price_min: Joi.number().min(0),
        price_max: Joi.number().min(0)
      }).default({}),
      sort_by: Joi.string().valid('relevance', 'price_asc', 'price_desc', 'name_asc', 'name_desc', 'newest', 'rating').default('relevance'),
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(50).default(20)
    });

    const { error, value } = searchSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { query, filters, page, limit } = value;

    // Search products
    const products = await Product.search(query, filters, { page, limit });

    // Log search activity
    const searchData = {
      query: query,
      normalizedQuery: query.toLowerCase().trim(),
      userId: req.user?.id,
      sessionId: req.sessionID || 'unknown',
      results: {
        total: products.length,
        clicked: 0,
        clickedProductIds: [],
        noResultsFound: products.length === 0
      },
      filters: filters,
      metadata: {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        source: 'web',
        responseTime: Date.now()
      }
    };

    await SearchAnalytics.create(searchData);

    // Log user activity
    if (req.user) {
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'search',
        details: {
          searchQuery: query,
          resultsCount: products.length,
          filters: filters,
          userAgent: req.get('User-Agent'),
          ip: req.ip
        }
      });
    }

    res.json({
      success: true,
      data: products,
      query: query,
      totalResults: products.length
    });

  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/:id/reviews - Get product reviews
router.get('/:id/reviews', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    if (!productId || productId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    const reviews = await product.getReviews(limit, offset);
    const rating = await product.getAverageRating();

    res.json({
      success: true,
      data: {
        reviews,
        rating,
        pagination: {
          page,
          limit,
          hasNext: reviews.length === limit,
          hasPrev: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Get product reviews error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/stats - Get product statistics (admin only)
router.get('/stats', [authMiddleware, adminMiddleware], async (req, res) => {
  try {
    const stats = await Product.getStats();

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Get product stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// POST /api/products - Create product (admin only)
router.post('/', [authMiddleware, adminMiddleware], async (req, res) => {
  try {
    const productSchema = Joi.object({
      name: Joi.string().required().max(500),
      slug: Joi.string().required().max(500),
      description: Joi.string().allow(''),
      short_description: Joi.string().max(1000),
      sku: Joi.string().required().max(100),
      barcode: Joi.string().max(100),
      price: Joi.number().required().min(0),
      compare_price: Joi.number().min(0),
      cost_price: Joi.number().min(0),
      track_quantity: Joi.boolean().default(true),
      quantity: Joi.number().integer().min(0).default(0),
      low_stock_threshold: Joi.number().integer().min(0).default(10),
      weight: Joi.number().min(0),
      dimensions_length: Joi.number().min(0),
      dimensions_width: Joi.number().min(0),
      dimensions_height: Joi.number().min(0),
      category_id: Joi.number().integer().positive(),
      brand_id: Joi.number().integer().positive(),
      vendor_id: Joi.number().integer().positive(),
      is_active: Joi.boolean().default(true),
      is_featured: Joi.boolean().default(false),
      is_digital: Joi.boolean().default(false),
      requires_shipping: Joi.boolean().default(true),
      meta_title: Joi.string().max(255),
      meta_description: Joi.string(),
      images: Joi.array().items(Joi.object({
        image_url: Joi.string().required(),
        alt_text: Joi.string(),
        sort_order: Joi.number().integer().min(0).default(0),
        is_primary: Joi.boolean().default(false)
      }))
    });

    const { error, value } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { images, ...productData } = value;

    // Create product
    const product = await Product.create(productData);

    // Add images if provided
    if (images && images.length > 0) {
      for (const imageData of images) {
        await product.addImage(imageData);
      }
    }

    // Get product with images
    const createdProduct = await Product.findById(product.id);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: createdProduct
    });

  } catch (error) {
    console.error('Create product error:', error);
    
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        error: 'Product with this SKU or slug already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/products/:id - Update product (admin only)
router.put('/:id', [authMiddleware, adminMiddleware], async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (!productId || productId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    const updateSchema = Joi.object({
      name: Joi.string().max(500),
      slug: Joi.string().max(500),
      description: Joi.string().allow(''),
      short_description: Joi.string().max(1000),
      sku: Joi.string().max(100),
      barcode: Joi.string().max(100),
      price: Joi.number().min(0),
      compare_price: Joi.number().min(0),
      cost_price: Joi.number().min(0),
      track_quantity: Joi.boolean(),
      quantity: Joi.number().integer().min(0),
      low_stock_threshold: Joi.number().integer().min(0),
      weight: Joi.number().min(0),
      dimensions_length: Joi.number().min(0),
      dimensions_width: Joi.number().min(0),
      dimensions_height: Joi.number().min(0),
      category_id: Joi.number().integer().positive().allow(null),
      brand_id: Joi.number().integer().positive().allow(null),
      vendor_id: Joi.number().integer().positive().allow(null),
      is_active: Joi.boolean(),
      is_featured: Joi.boolean(),
      is_digital: Joi.boolean(),
      requires_shipping: Joi.boolean(),
      meta_title: Joi.string().max(255).allow(''),
      meta_description: Joi.string().allow('')
    });

    const { error, value } = updateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    // Update product
    await product.update(value);

    // Get updated product
    const updatedProduct = await Product.findById(productId);

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });

  } catch (error) {
    console.error('Update product error:', error);
    
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        error: 'Product with this SKU or slug already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/products/:id/inventory - Update product inventory (admin only)
router.put('/:id/inventory', [authMiddleware, adminMiddleware], async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (!productId || productId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }

    const inventorySchema = Joi.object({
      quantity_change: Joi.number().integer().required(),
      type: Joi.string().valid('purchase', 'sale', 'adjustment', 'return').default('adjustment'),
      notes: Joi.string().max(500)
    });

    const { error, value } = inventorySchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    const { quantity_change, type, notes } = value;

    // Update inventory
    await product.updateInventory(quantity_change, type, null, notes, req.user.id);

    res.json({
      success: true,
      message: 'Inventory updated successfully',
      data: {
        product_id: productId,
        old_quantity: product.quantity - quantity_change,
        new_quantity: product.quantity,
        change: quantity_change
      }
    });

  } catch (error) {
    console.error('Update inventory error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// DELETE /api/products/:id - Delete product (admin only)
router.delete('/:id', [authMiddleware, adminMiddleware], async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (!productId || productId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Delete product
    await product.delete();

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;