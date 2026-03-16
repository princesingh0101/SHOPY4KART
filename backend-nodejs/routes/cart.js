const express = require('express');
const Joi = require('joi');
const db = require('../config/database');
const Product = require('../models/mysql/Product');
const { UserActivity } = require('../models/mongodb/analytics');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Cart item validation schema
const cartItemSchema = Joi.object({
  product_id: Joi.number().integer().positive().required(),
  quantity: Joi.number().integer().min(1).max(99).required()
});

// GET /api/cart - Get cart items
router.get('/', authMiddleware, async (req, res) => {
  try {
    const query = `
      SELECT ci.*, p.name, p.slug, p.price, p.compare_price, p.quantity as stock,
             p.is_active, p.track_quantity, pi.image_url,
             c.name as category_name
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ci.user_id = ?
      ORDER BY ci.created_at DESC
    `;
    
    const connection = db.getMySQL();
    const [items] = await connection.execute(query, [req.user.id]);

    // Calculate totals
    let subtotal = 0;
    let totalItems = 0;
    const validItems = [];

    for (const item of items) {
      if (item.is_active) {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        totalItems += item.quantity;
        
        validItems.push({
          ...item,
          total: itemTotal,
          inStock: item.track_quantity ? item.stock >= item.quantity : true,
          maxQuantity: item.track_quantity ? item.stock : 99
        });
      }
    }

    // Calculate shipping
    const shippingThreshold = 500;
    const shippingCost = subtotal >= shippingThreshold ? 0 : 50;
    
    // Calculate tax (18% GST)
    const taxAmount = subtotal * 0.18;
    
    const total = subtotal + shippingCost + taxAmount;

    res.json({
      success: true,
      data: {
        items: validItems,
        summary: {
          itemCount: validItems.length,
          totalItems: totalItems,
          subtotal: parseFloat(subtotal.toFixed(2)),
          shippingCost: shippingCost,
          taxAmount: parseFloat(taxAmount.toFixed(2)),
          total: parseFloat(total.toFixed(2)),
          freeShippingThreshold: shippingThreshold,
          freeShippingEligible: subtotal >= shippingThreshold,
          amountForFreeShipping: subtotal < shippingThreshold ? 
            shippingThreshold - subtotal : 0
        }
      }
    });

  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// POST /api/cart/add - Add item to cart
router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { error, value } = cartItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { product_id, quantity } = value;

    // Check if product exists and is active
    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    if (!product.is_active) {
      return res.status(400).json({
        success: false,
        error: 'Product is not available'
      });
    }

    // Check stock
    if (!product.isInStock(quantity)) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
        availableStock: product.quantity
      });
    }

    const connection = db.getMySQL();

    // Check if item already exists in cart
    const [existingItems] = await connection.execute(
      'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?',
      [req.user.id, product_id]
    );

    if (existingItems.length > 0) {
      // Update existing item
      const newQuantity = existingItems[0].quantity + quantity;
      
      if (!product.isInStock(newQuantity)) {
        return res.status(400).json({
          success: false,
          error: 'Cannot add more items. Insufficient stock.',
          availableStock: product.quantity,
          currentCartQuantity: existingItems[0].quantity
        });
      }

      await connection.execute(
        'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
        [newQuantity, req.user.id, product_id]
      );

      // Log activity
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'add_to_cart',
        details: {
          productId: product_id,
          productName: product.name,
          quantity: quantity,
          newTotal: newQuantity,
          action: 'update'
        }
      });

      res.json({
        success: true,
        message: 'Cart updated successfully',
        data: {
          productId: product_id,
          quantity: newQuantity,
          action: 'updated'
        }
      });
    } else {
      // Add new item
      await connection.execute(
        'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [req.user.id, product_id, quantity]
      );

      // Log activity
      await UserActivity.create({
        userId: req.user.id,
        sessionId: req.sessionID || 'unknown',
        action: 'add_to_cart',
        details: {
          productId: product_id,
          productName: product.name,
          quantity: quantity,
          action: 'add'
        }
      });

      res.status(201).json({
        success: true,
        message: 'Item added to cart successfully',
        data: {
          productId: product_id,
          quantity: quantity,
          action: 'added'
        }
      });
    }

  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/cart/:id - Update cart item quantity
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const cartItemId = parseInt(req.params.id);
    const { quantity } = req.body;

    if (!cartItemId || cartItemId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid cart item ID'
      });
    }

    if (!quantity || quantity < 1 || quantity > 99) {
      return res.status(400).json({
        success: false,
        error: 'Quantity must be between 1 and 99'
      });
    }

    const connection = db.getMySQL();

    // Get cart item
    const [cartItems] = await connection.execute(
      'SELECT * FROM cart_items WHERE id = ? AND user_id = ?',
      [cartItemId, req.user.id]
    );

    if (cartItems.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }

    const cartItem = cartItems[0];

    // Check product stock
    const product = await Product.findById(cartItem.product_id);
    if (!product || !product.is_active) {
      return res.status(400).json({
        success: false,
        error: 'Product is no longer available'
      });
    }

    if (!product.isInStock(quantity)) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
        availableStock: product.quantity
      });
    }

    // Update quantity
    await connection.execute(
      'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [quantity, cartItemId]
    );

    // Log activity
    await UserActivity.create({
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action: 'add_to_cart',
      details: {
        productId: cartItem.product_id,
        productName: product.name,
        oldQuantity: cartItem.quantity,
        newQuantity: quantity,
        action: 'update_quantity'
      }
    });

    res.json({
      success: true,
      message: 'Cart item updated successfully',
      data: {
        cartItemId: cartItemId,
        productId: cartItem.product_id,
        quantity: quantity
      }
    });

  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const cartItemId = parseInt(req.params.id);

    if (!cartItemId || cartItemId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid cart item ID'
      });
    }

    const connection = db.getMySQL();

    // Get cart item before deleting
    const [cartItems] = await connection.execute(
      'SELECT ci.*, p.name FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.id = ? AND ci.user_id = ?',
      [cartItemId, req.user.id]
    );

    if (cartItems.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }

    const cartItem = cartItems[0];

    // Delete cart item
    await connection.execute(
      'DELETE FROM cart_items WHERE id = ? AND user_id = ?',
      [cartItemId, req.user.id]
    );

    // Log activity
    await UserActivity.create({
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action: 'remove_from_cart',
      details: {
        productId: cartItem.product_id,
        productName: cartItem.name,
        quantity: cartItem.quantity
      }
    });

    res.json({
      success: true,
      message: 'Item removed from cart successfully',
      data: {
        cartItemId: cartItemId,
        productId: cartItem.product_id
      }
    });

  } catch (error) {
    console.error('Remove cart item error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// DELETE /api/cart/clear - Clear cart
router.delete('/clear', authMiddleware, async (req, res) => {
  try {
    const connection = db.getMySQL();

    // Get cart items count before clearing
    const [countResult] = await connection.execute(
      'SELECT COUNT(*) as count FROM cart_items WHERE user_id = ?',
      [req.user.id]
    );

    const itemCount = countResult[0].count;

    // Clear cart
    await connection.execute(
      'DELETE FROM cart_items WHERE user_id = ?',
      [req.user.id]
    );

    // Log activity
    await UserActivity.create({
      userId: req.user.id,
      sessionId: req.sessionID || 'unknown',
      action: 'clear_cart',
      details: {
        itemsRemoved: itemCount
      }
    });

    res.json({
      success: true,
      message: 'Cart cleared successfully',
      data: {
        itemsRemoved: itemCount
      }
    });

  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// POST /api/cart/bulk-add - Add multiple items to cart
router.post('/bulk-add', authMiddleware, async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Items array is required'
      });
    }

    if (items.length > 20) {
      return res.status(400).json({
        success: false,
        error: 'Maximum 20 items can be added at once'
      });
    }

    // Validate each item
    const validationErrors = [];
    const validatedItems = [];

    for (let i = 0; i < items.length; i++) {
      const { error, value } = cartItemSchema.validate(items[i]);
      if (error) {
        validationErrors.push(`Item ${i + 1}: ${error.details[0].message}`);
      } else {
        validatedItems.push(value);
      }
    }

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation errors',
        details: validationErrors
      });
    }

    const connection = db.getMySQL();
    const results = [];
    const errors = [];

    for (const item of validatedItems) {
      try {
        const { product_id, quantity } = item;

        // Check product
        const product = await Product.findById(product_id);
        if (!product || !product.is_active || !product.isInStock(quantity)) {
          errors.push({
            product_id,
            error: !product ? 'Product not found' : 
                   !product.is_active ? 'Product not available' : 
                   'Insufficient stock'
          });
          continue;
        }

        // Check if item exists in cart
        const [existingItems] = await connection.execute(
          'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?',
          [req.user.id, product_id]
        );

        if (existingItems.length > 0) {
          const newQuantity = existingItems[0].quantity + quantity;
          if (!product.isInStock(newQuantity)) {
            errors.push({
              product_id,
              error: 'Total quantity exceeds available stock'
            });
            continue;
          }

          await connection.execute(
            'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
            [newQuantity, req.user.id, product_id]
          );

          results.push({
            product_id,
            action: 'updated',
            quantity: newQuantity
          });
        } else {
          await connection.execute(
            'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
            [req.user.id, product_id, quantity]
          );

          results.push({
            product_id,
            action: 'added',
            quantity
          });
        }

        // Log activity
        await UserActivity.create({
          userId: req.user.id,
          sessionId: req.sessionID || 'unknown',
          action: 'add_to_cart',
          details: {
            productId: product_id,
            productName: product.name,
            quantity,
            action: 'bulk_add'
          }
        });

      } catch (itemError) {
        console.error(`Error processing item ${item.product_id}:`, itemError);
        errors.push({
          product_id: item.product_id,
          error: 'Processing error'
        });
      }
    }

    res.json({
      success: true,
      message: 'Bulk add completed',
      data: {
        successful: results,
        errors: errors,
        successCount: results.length,
        errorCount: errors.length
      }
    });

  } catch (error) {
    console.error('Bulk add to cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/cart/count - Get cart item count
router.get('/count', authMiddleware, async (req, res) => {
  try {
    const connection = db.getMySQL();
    
    const [result] = await connection.execute(
      'SELECT COUNT(*) as count, COALESCE(SUM(quantity), 0) as total_items FROM cart_items WHERE user_id = ?',
      [req.user.id]
    );

    res.json({
      success: true,
      data: {
        itemCount: parseInt(result[0].count),
        totalItems: parseInt(result[0].total_items)
      }
    });

  } catch (error) {
    console.error('Get cart count error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;