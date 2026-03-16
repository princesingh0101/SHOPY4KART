const db = require('../../config/database');
const bcrypt = require('bcryptjs');

class User {
  constructor(userData) {
    this.id = userData.id;
    this.username = userData.username;
    this.email = userData.email;
    this.password_hash = userData.password_hash;
    this.first_name = userData.first_name;
    this.last_name = userData.last_name;
    this.phone = userData.phone;
    this.date_of_birth = userData.date_of_birth;
    this.gender = userData.gender;
    this.profile_image = userData.profile_image;
    this.is_active = userData.is_active;
    this.is_verified = userData.is_verified;
    this.role = userData.role;
    this.last_login = userData.last_login;
    this.created_at = userData.created_at;
    this.updated_at = userData.updated_at;
  }

  // Create new user
  static async create(userData) {
    try {
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      
      const query = `
        INSERT INTO users 
        (username, email, password_hash, first_name, last_name, phone, date_of_birth, gender, role, is_verified)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const values = [
        userData.username,
        userData.email,
        hashedPassword,
        userData.first_name || null,
        userData.last_name || null,
        userData.phone || null,
        userData.date_of_birth || null,
        userData.gender || null,
        userData.role || 'customer',
        userData.is_verified || false
      ];

      const connection = db.getMySQL();
      const [result] = await connection.execute(query, values);
      
      // Return user without password
      const newUser = await this.findById(result.insertId);
      delete newUser.password_hash;
      return newUser;
    } catch (error) {
      throw error;
    }
  }

  // Find user by ID
  static async findById(id) {
    try {
      const query = 'SELECT * FROM users WHERE id = ?';
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [id]);
      
      if (rows.length === 0) {
        return null;
      }
      
      return new User(rows[0]);
    } catch (error) {
      throw error;
    }
  }

  // Find user by email
  static async findByEmail(email) {
    try {
      const query = 'SELECT * FROM users WHERE email = ?';
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [email]);
      
      if (rows.length === 0) {
        return null;
      }
      
      return new User(rows[0]);
    } catch (error) {
      throw error;
    }
  }

  // Find user by username
  static async findByUsername(username) {
    try {
      const query = 'SELECT * FROM users WHERE username = ?';
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [username]);
      
      if (rows.length === 0) {
        return null;
      }
      
      return new User(rows[0]);
    } catch (error) {
      throw error;
    }
  }

  // Validate password
  async validatePassword(password) {
    return await bcrypt.compare(password, this.password_hash);
  }

  // Update user
  async update(updateData) {
    try {
      const allowedFields = [
        'username', 'email', 'first_name', 'last_name', 'phone', 
        'date_of_birth', 'gender', 'profile_image', 'is_active', 
        'is_verified', 'role'
      ];
      
      const updateFields = [];
      const updateValues = [];
      
      for (const [key, value] of Object.entries(updateData)) {
        if (allowedFields.includes(key)) {
          updateFields.push(`${key} = ?`);
          updateValues.push(value);
        }
      }
      
      if (updateFields.length === 0) {
        throw new Error('No valid fields to update');
      }
      
      updateValues.push(this.id);
      
      const query = `
        UPDATE users 
        SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;
      
      const connection = db.getMySQL();
      await connection.execute(query, updateValues);
      
      // Refresh user data
      const updatedUser = await User.findById(this.id);
      Object.assign(this, updatedUser);
      
      return this;
    } catch (error) {
      throw error;
    }
  }

  // Update password
  async updatePassword(newPassword) {
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      const query = 'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
      
      const connection = db.getMySQL();
      await connection.execute(query, [hashedPassword, this.id]);
      
      this.password_hash = hashedPassword;
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Update last login
  async updateLastLogin() {
    try {
      const query = 'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?';
      const connection = db.getMySQL();
      await connection.execute(query, [this.id]);
      
      this.last_login = new Date();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Get user's addresses
  async getAddresses() {
    try {
      const query = 'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC';
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get user's orders
  async getOrders(limit = 10, offset = 0) {
    try {
      const query = `
        SELECT o.*, 
               COUNT(oi.id) as item_count,
               GROUP_CONCAT(CONCAT(p.name, ' (', oi.quantity, ')') SEPARATOR ', ') as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE o.user_id = ?
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id, limit, offset]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get user's cart items
  async getCartItems() {
    try {
      const query = `
        SELECT ci.*, p.name, p.price, p.slug, pi.image_url
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        WHERE ci.user_id = ?
        ORDER BY ci.created_at DESC
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get user's wishlist items
  async getWishlistItems() {
    try {
      const query = `
        SELECT w.*, p.name, p.price, p.slug, pi.image_url
        FROM wishlists w
        JOIN products p ON w.product_id = p.id
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        WHERE w.user_id = ?
        ORDER BY w.created_at DESC
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get all users (admin function)
  static async getAll(filters = {}, pagination = {}) {
    try {
      const { page = 1, limit = 20 } = pagination;
      const offset = (page - 1) * limit;
      
      let whereConditions = [];
      let queryParams = [];
      
      // Apply filters
      if (filters.role) {
        whereConditions.push('role = ?');
        queryParams.push(filters.role);
      }
      
      if (filters.is_active !== undefined) {
        whereConditions.push('is_active = ?');
        queryParams.push(filters.is_active);
      }
      
      if (filters.search) {
        whereConditions.push('(username LIKE ? OR email LIKE ? OR CONCAT(first_name, " ", last_name) LIKE ?)');
        const searchTerm = `%${filters.search}%`;
        queryParams.push(searchTerm, searchTerm, searchTerm);
      }
      
      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
      
      const query = `
        SELECT id, username, email, first_name, last_name, phone, role, 
               is_active, is_verified, last_login, created_at, updated_at
        FROM users
        ${whereClause}
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      queryParams.push(limit, offset);
      
      // Get total count
      const countQuery = `SELECT COUNT(*) as total FROM users ${whereClause}`;
      const countParams = queryParams.slice(0, -2); // Remove limit and offset
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      const [countResult] = await connection.execute(countQuery, countParams);
      
      return {
        users: rows,
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      };
    } catch (error) {
      throw error;
    }
  }

  // Soft delete user
  async softDelete() {
    try {
      const query = 'UPDATE users SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
      const connection = db.getMySQL();
      await connection.execute(query, [this.id]);
      
      this.is_active = false;
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Hard delete user (admin only)
  async delete() {
    try {
      const connection = db.getMySQL();
      
      // Delete related records first (or handle with CASCADE)
      await connection.execute('DELETE FROM cart_items WHERE user_id = ?', [this.id]);
      await connection.execute('DELETE FROM wishlists WHERE user_id = ?', [this.id]);
      await connection.execute('DELETE FROM addresses WHERE user_id = ?', [this.id]);
      
      // Delete user
      await connection.execute('DELETE FROM users WHERE id = ?', [this.id]);
      
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Check if user is admin
  isAdmin() {
    return this.role === 'admin' || this.role === 'super_admin';
  }

  // Check if user is super admin
  isSuperAdmin() {
    return this.role === 'super_admin';
  }

  // Get user stats (for admin dashboard)
  static async getStats() {
    try {
      const query = `
        SELECT 
          COUNT(*) as total_users,
          COUNT(CASE WHEN role = 'customer' THEN 1 END) as customers,
          COUNT(CASE WHEN role = 'admin' OR role = 'super_admin' THEN 1 END) as admins,
          COUNT(CASE WHEN role = 'employee' THEN 1 END) as employees,
          COUNT(CASE WHEN is_active = true THEN 1 END) as active_users,
          COUNT(CASE WHEN is_verified = true THEN 1 END) as verified_users,
          COUNT(CASE WHEN DATE(created_at) = CURDATE() THEN 1 END) as new_today,
          COUNT(CASE WHEN DATE(created_at) >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) THEN 1 END) as new_this_week
        FROM users
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query);
      
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Convert to JSON (remove sensitive data)
  toJSON() {
    const userObj = { ...this };
    delete userObj.password_hash;
    return userObj;
  }
}

module.exports = User;