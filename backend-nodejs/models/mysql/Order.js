const db = require('../../config/database');
const { v4: uuidv4 } = require('uuid');

class Order {
  constructor(orderData) {
    this.id = orderData.id;
    this.order_number = orderData.order_number;
    this.user_id = orderData.user_id;
    this.status = orderData.status;
    this.payment_status = orderData.payment_status;
    this.payment_method = orderData.payment_method;
    this.payment_id = orderData.payment_id;
    this.subtotal = orderData.subtotal;
    this.tax_amount = orderData.tax_amount;
    this.shipping_amount = orderData.shipping_amount;
    this.discount_amount = orderData.discount_amount;
    this.total_amount = orderData.total_amount;
    this.currency = orderData.currency;
    this.shipping_address = orderData.shipping_address;
    this.billing_address = orderData.billing_address;
    this.notes = orderData.notes;
    this.shipped_at = orderData.shipped_at;
    this.delivered_at = orderData.delivered_at;
    this.created_at = orderData.created_at;
    this.updated_at = orderData.updated_at;
  }

  // Generate unique order number
  static generateOrderNumber() {
    const prefix = 'SHO';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
  }

  // Create new order
  static async create(orderData) {
    try {
      const connection = db.getMySQL();
      
      // Start transaction
      await connection.beginTransaction();
      
      try {
        // Generate order number if not provided
        const orderNumber = orderData.order_number || this.generateOrderNumber();
        
        // Create order
        const orderQuery = `
          INSERT INTO orders 
          (order_number, user_id, status, payment_status, payment_method, payment_id,
           subtotal, tax_amount, shipping_amount, discount_amount, total_amount, currency,
           shipping_address, billing_address, notes)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        const orderValues = [
          orderNumber,
          orderData.user_id,
          orderData.status || 'pending',
          orderData.payment_status || 'pending',
          orderData.payment_method || null,
          orderData.payment_id || null,
          orderData.subtotal,
          orderData.tax_amount || 0,
          orderData.shipping_amount || 0,
          orderData.discount_amount || 0,
          orderData.total_amount,
          orderData.currency || 'INR',
          JSON.stringify(orderData.shipping_address),
          JSON.stringify(orderData.billing_address),
          orderData.notes || null
        ];
        
        const [orderResult] = await connection.execute(orderQuery, orderValues);
        const orderId = orderResult.insertId;
        
        // Add order items
        if (orderData.items && orderData.items.length > 0) {
          const itemQuery = `
            INSERT INTO order_items (order_id, product_id, quantity, price, total, product_data)
            VALUES (?, ?, ?, ?, ?, ?)
          `;
          
          for (const item of orderData.items) {
            const itemValues = [
              orderId,
              item.product_id,
              item.quantity,
              item.price,
              item.price * item.quantity,
              JSON.stringify(item.product_data || {})
            ];
            
            await connection.execute(itemQuery, itemValues);
            
            // Update product inventory if tracking quantity
            await connection.execute(
              'UPDATE products SET quantity = quantity - ? WHERE id = ? AND track_quantity = true',
              [item.quantity, item.product_id]
            );
            
            // Log inventory change
            await connection.execute(
              `INSERT INTO inventory_logs 
               (product_id, type, quantity_change, quantity_after, reference_id, reference_type, notes)
               VALUES (?, ?, ?, (SELECT quantity FROM products WHERE id = ?), ?, ?, ?)`,
              [item.product_id, 'sale', -item.quantity, item.product_id, orderId, 'order', `Sale - Order ${orderNumber}`]
            );
          }
        }
        
        await connection.commit();
        
        // Return the created order
        return await this.findById(orderId);
      } catch (error) {
        await connection.rollback();
        throw error;
      }
    } catch (error) {
      throw error;
    }
  }

  // Find order by ID
  static async findById(id) {
    try {
      const query = `
        SELECT o.*, u.username, u.email, u.first_name, u.last_name
        FROM orders o
        JOIN users u ON o.user_id = u.id
        WHERE o.id = ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [id]);
      
      if (rows.length === 0) {
        return null;
      }
      
      const order = new Order(rows[0]);
      
      // Parse JSON fields
      if (order.shipping_address) {
        order.shipping_address = JSON.parse(order.shipping_address);
      }
      if (order.billing_address) {
        order.billing_address = JSON.parse(order.billing_address);
      }
      
      // Get order items
      order.items = await order.getOrderItems();
      
      return order;
    } catch (error) {
      throw error;
    }
  }

  // Find order by order number
  static async findByOrderNumber(orderNumber) {
    try {
      const query = `
        SELECT o.*, u.username, u.email, u.first_name, u.last_name
        FROM orders o
        JOIN users u ON o.user_id = u.id
        WHERE o.order_number = ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [orderNumber]);
      
      if (rows.length === 0) {
        return null;
      }
      
      const order = new Order(rows[0]);
      
      // Parse JSON fields
      if (order.shipping_address) {
        order.shipping_address = JSON.parse(order.shipping_address);
      }
      if (order.billing_address) {
        order.billing_address = JSON.parse(order.billing_address);
      }
      
      order.items = await order.getOrderItems();
      
      return order;
    } catch (error) {
      throw error;
    }
  }

  // Get order items
  async getOrderItems() {
    try {
      const query = `
        SELECT oi.*, p.name, p.slug, p.sku, pi.image_url
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        WHERE oi.order_id = ?
        ORDER BY oi.id
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return rows.map(item => ({
        ...item,
        product_data: item.product_data ? JSON.parse(item.product_data) : {}
      }));
    } catch (error) {
      throw error;
    }
  }

  // Get all orders with filters
  static async getAll(filters = {}, pagination = {}) {
    try {
      const { page = 1, limit = 20 } = pagination;
      const offset = (page - 1) * limit;
      
      let whereConditions = [];
      let queryParams = [];
      
      // Apply filters
      if (filters.user_id) {
        whereConditions.push('o.user_id = ?');
        queryParams.push(filters.user_id);
      }
      
      if (filters.status) {
        whereConditions.push('o.status = ?');
        queryParams.push(filters.status);
      }
      
      if (filters.payment_status) {
        whereConditions.push('o.payment_status = ?');
        queryParams.push(filters.payment_status);
      }
      
      if (filters.date_from) {
        whereConditions.push('DATE(o.created_at) >= ?');
        queryParams.push(filters.date_from);
      }
      
      if (filters.date_to) {
        whereConditions.push('DATE(o.created_at) <= ?');
        queryParams.push(filters.date_to);
      }
      
      if (filters.search) {
        whereConditions.push('(o.order_number LIKE ? OR u.username LIKE ? OR u.email LIKE ?)');
        const searchTerm = `%${filters.search}%`;
        queryParams.push(searchTerm, searchTerm, searchTerm);
      }
      
      if (filters.amount_min) {
        whereConditions.push('o.total_amount >= ?');
        queryParams.push(filters.amount_min);
      }
      
      if (filters.amount_max) {
        whereConditions.push('o.total_amount <= ?');
        queryParams.push(filters.amount_max);
      }
      
      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
      
      const query = `
        SELECT o.*, u.username, u.email, u.first_name, u.last_name,
               COUNT(oi.id) as item_count
        FROM orders o
        JOIN users u ON o.user_id = u.id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        ${whereClause}
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      queryParams.push(limit, offset);
      
      // Get total count
      const countQuery = `
        SELECT COUNT(DISTINCT o.id) as total 
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ${whereClause}
      `;
      const countParams = queryParams.slice(0, -2); // Remove limit and offset
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      const [countResult] = await connection.execute(countQuery, countParams);
      
      return {
        orders: rows,
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      };
    } catch (error) {
      throw error;
    }
  }

  // Update order status
  async updateStatus(newStatus, notes = null) {
    try {
      const connection = db.getMySQL();
      
      let updateFields = ['status = ?', 'updated_at = CURRENT_TIMESTAMP'];
      let updateValues = [newStatus];
      
      // Set timestamp for specific statuses
      if (newStatus === 'shipped' && this.status !== 'shipped') {
        updateFields.push('shipped_at = CURRENT_TIMESTAMP');
      }
      
      if (newStatus === 'delivered' && this.status !== 'delivered') {
        updateFields.push('delivered_at = CURRENT_TIMESTAMP');
      }
      
      if (notes) {
        updateFields.push('notes = ?');
        updateValues.push(notes);
      }
      
      updateValues.push(this.id);
      
      const query = `UPDATE orders SET ${updateFields.join(', ')} WHERE id = ?`;
      await connection.execute(query, updateValues);
      
      this.status = newStatus;
      if (notes) this.notes = notes;
      
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Update payment status
  async updatePaymentStatus(paymentStatus, paymentId = null) {
    try {
      const connection = db.getMySQL();
      
      const query = `
        UPDATE orders 
        SET payment_status = ?, payment_id = COALESCE(?, payment_id), updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;
      
      await connection.execute(query, [paymentStatus, paymentId, this.id]);
      
      this.payment_status = paymentStatus;
      if (paymentId) this.payment_id = paymentId;
      
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Cancel order
  async cancel(reason = null) {
    try {
      const connection = db.getMySQL();
      
      // Start transaction
      await connection.beginTransaction();
      
      try {
        // Update order status
        await connection.execute(
          'UPDATE orders SET status = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          ['cancelled', reason, this.id]
        );
        
        // Restore inventory
        const items = await this.getOrderItems();
        for (const item of items) {
          await connection.execute(
            'UPDATE products SET quantity = quantity + ? WHERE id = ? AND track_quantity = true',
            [item.quantity, item.product_id]
          );
          
          // Log inventory restoration
          await connection.execute(
            `INSERT INTO inventory_logs 
             (product_id, type, quantity_change, quantity_after, reference_id, reference_type, notes)
             VALUES (?, ?, ?, (SELECT quantity FROM products WHERE id = ?), ?, ?, ?)`,
            [item.product_id, 'return', item.quantity, item.product_id, this.id, 'order', `Cancelled order - ${this.order_number}`]
          );
        }
        
        await connection.commit();
        
        this.status = 'cancelled';
        this.notes = reason;
        
        return true;
      } catch (error) {
        await connection.rollback();
        throw error;
      }
    } catch (error) {
      throw error;
    }
  }

  // Get order statistics
  static async getStats(dateRange = {}) {
    try {
      let whereConditions = [];
      let queryParams = [];
      
      if (dateRange.start) {
        whereConditions.push('DATE(created_at) >= ?');
        queryParams.push(dateRange.start);
      }
      
      if (dateRange.end) {
        whereConditions.push('DATE(created_at) <= ?');
        queryParams.push(dateRange.end);
      }
      
      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
      
      const query = `
        SELECT 
          COUNT(*) as total_orders,
          COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
          COUNT(CASE WHEN status = 'confirmed' THEN 1 END) as confirmed_orders,
          COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
          COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped_orders,
          COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
          COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
          COUNT(CASE WHEN status = 'refunded' THEN 1 END) as refunded_orders,
          COUNT(CASE WHEN payment_status = 'paid' THEN 1 END) as paid_orders,
          COUNT(CASE WHEN payment_status = 'pending' THEN 1 END) as payment_pending,
          COUNT(CASE WHEN payment_status = 'failed' THEN 1 END) as payment_failed,
          SUM(total_amount) as total_revenue,
          AVG(total_amount) as avg_order_value,
          MIN(total_amount) as min_order_value,
          MAX(total_amount) as max_order_value,
          SUM(CASE WHEN status = 'delivered' THEN total_amount ELSE 0 END) as delivered_revenue,
          COUNT(CASE WHEN DATE(created_at) = CURDATE() THEN 1 END) as today_orders,
          SUM(CASE WHEN DATE(created_at) = CURDATE() THEN total_amount ELSE 0 END) as today_revenue
        FROM orders
        ${whereClause}
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Get sales by date range
  static async getSalesByDateRange(startDate, endDate, groupBy = 'day') {
    try {
      let dateFormat;
      switch (groupBy) {
        case 'hour':
          dateFormat = '%Y-%m-%d %H:00:00';
          break;
        case 'day':
          dateFormat = '%Y-%m-%d';
          break;
        case 'week':
          dateFormat = '%Y-%u';
          break;
        case 'month':
          dateFormat = '%Y-%m';
          break;
        default:
          dateFormat = '%Y-%m-%d';
      }
      
      const query = `
        SELECT 
          DATE_FORMAT(created_at, ?) as period,
          COUNT(*) as orders,
          SUM(total_amount) as revenue,
          AVG(total_amount) as avg_order_value,
          COUNT(DISTINCT user_id) as unique_customers
        FROM orders
        WHERE DATE(created_at) BETWEEN ? AND ?
        AND status != 'cancelled'
        GROUP BY DATE_FORMAT(created_at, ?)
        ORDER BY period
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [dateFormat, startDate, endDate, dateFormat]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get top customers
  static async getTopCustomers(limit = 10, dateRange = {}) {
    try {
      let whereConditions = ['o.status = "delivered"'];
      let queryParams = [];
      
      if (dateRange.start) {
        whereConditions.push('DATE(o.created_at) >= ?');
        queryParams.push(dateRange.start);
      }
      
      if (dateRange.end) {
        whereConditions.push('DATE(o.created_at) <= ?');
        queryParams.push(dateRange.end);
      }
      
      queryParams.push(limit);
      
      const whereClause = whereConditions.join(' AND ');
      
      const query = `
        SELECT 
          u.id, u.username, u.email, u.first_name, u.last_name,
          COUNT(o.id) as total_orders,
          SUM(o.total_amount) as total_spent,
          AVG(o.total_amount) as avg_order_value,
          MAX(o.created_at) as last_order_date
        FROM orders o
        JOIN users u ON o.user_id = u.id
        WHERE ${whereClause}
        GROUP BY u.id
        ORDER BY total_spent DESC
        LIMIT ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get recent orders
  static async getRecentOrders(limit = 10) {
    try {
      const query = `
        SELECT o.*, u.username, u.first_name, u.last_name,
               COUNT(oi.id) as item_count
        FROM orders o
        JOIN users u ON o.user_id = u.id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [limit]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Check if order can be cancelled
  canBeCancelled() {
    const cancellableStatuses = ['pending', 'confirmed'];
    return cancellableStatuses.includes(this.status);
  }

  // Check if order can be refunded
  canBeRefunded() {
    return this.status === 'delivered' && this.payment_status === 'paid';
  }

  // Convert to JSON
  toJSON() {
    return {
      ...this,
      shipping_address: typeof this.shipping_address === 'string' ? 
        JSON.parse(this.shipping_address) : this.shipping_address,
      billing_address: typeof this.billing_address === 'string' ? 
        JSON.parse(this.billing_address) : this.billing_address
    };
  }
}

module.exports = Order;