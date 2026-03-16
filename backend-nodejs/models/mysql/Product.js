const db = require('../../config/database');

class Product {
  constructor(productData) {
    this.id = productData.id;
    this.name = productData.name;
    this.slug = productData.slug;
    this.description = productData.description;
    this.short_description = productData.short_description;
    this.sku = productData.sku;
    this.barcode = productData.barcode;
    this.price = productData.price;
    this.compare_price = productData.compare_price;
    this.cost_price = productData.cost_price;
    this.track_quantity = productData.track_quantity;
    this.quantity = productData.quantity;
    this.low_stock_threshold = productData.low_stock_threshold;
    this.weight = productData.weight;
    this.dimensions_length = productData.dimensions_length;
    this.dimensions_width = productData.dimensions_width;
    this.dimensions_height = productData.dimensions_height;
    this.category_id = productData.category_id;
    this.brand_id = productData.brand_id;
    this.vendor_id = productData.vendor_id;
    this.is_active = productData.is_active;
    this.is_featured = productData.is_featured;
    this.is_digital = productData.is_digital;
    this.requires_shipping = productData.requires_shipping;
    this.meta_title = productData.meta_title;
    this.meta_description = productData.meta_description;
    this.created_at = productData.created_at;
    this.updated_at = productData.updated_at;
  }

  // Create new product
  static async create(productData) {
    try {
      const query = `
        INSERT INTO products 
        (name, slug, description, short_description, sku, barcode, price, compare_price, 
         cost_price, track_quantity, quantity, low_stock_threshold, weight, 
         dimensions_length, dimensions_width, dimensions_height, category_id, brand_id, 
         vendor_id, is_active, is_featured, is_digital, requires_shipping, 
         meta_title, meta_description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const values = [
        productData.name,
        productData.slug,
        productData.description || null,
        productData.short_description || null,
        productData.sku,
        productData.barcode || null,
        productData.price,
        productData.compare_price || null,
        productData.cost_price || null,
        productData.track_quantity !== undefined ? productData.track_quantity : true,
        productData.quantity || 0,
        productData.low_stock_threshold || 10,
        productData.weight || null,
        productData.dimensions_length || null,
        productData.dimensions_width || null,
        productData.dimensions_height || null,
        productData.category_id || null,
        productData.brand_id || null,
        productData.vendor_id || null,
        productData.is_active !== undefined ? productData.is_active : true,
        productData.is_featured !== undefined ? productData.is_featured : false,
        productData.is_digital !== undefined ? productData.is_digital : false,
        productData.requires_shipping !== undefined ? productData.requires_shipping : true,
        productData.meta_title || null,
        productData.meta_description || null
      ];

      const connection = db.getMySQL();
      const [result] = await connection.execute(query, values);
      
      return await this.findById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  // Find product by ID
  static async findById(id) {
    try {
      const query = `
        SELECT p.*, 
               c.name as category_name,
               b.name as brand_name,
               b.logo as brand_logo
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.id = ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [id]);
      
      if (rows.length === 0) {
        return null;
      }
      
      const product = new Product(rows[0]);
      
      // Get product images
      product.images = await product.getImages();
      
      // Get average rating
      product.rating = await product.getAverageRating();
      
      return product;
    } catch (error) {
      throw error;
    }
  }

  // Find product by slug
  static async findBySlug(slug) {
    try {
      const query = `
        SELECT p.*, 
               c.name as category_name,
               b.name as brand_name,
               b.logo as brand_logo
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.slug = ? AND p.is_active = true
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [slug]);
      
      if (rows.length === 0) {
        return null;
      }
      
      const product = new Product(rows[0]);
      product.images = await product.getImages();
      product.rating = await product.getAverageRating();
      
      return product;
    } catch (error) {
      throw error;
    }
  }

  // Get all products with filters
  static async getAll(filters = {}, pagination = {}) {
    try {
      const { page = 1, limit = 20 } = pagination;
      const offset = (page - 1) * limit;
      
      let whereConditions = ['p.is_active = true'];
      let queryParams = [];
      
      // Apply filters
      if (filters.category_id) {
        whereConditions.push('p.category_id = ?');
        queryParams.push(filters.category_id);
      }
      
      if (filters.brand_id) {
        whereConditions.push('p.brand_id = ?');
        queryParams.push(filters.brand_id);
      }
      
      if (filters.is_featured !== undefined) {
        whereConditions.push('p.is_featured = ?');
        queryParams.push(filters.is_featured);
      }
      
      if (filters.price_min) {
        whereConditions.push('p.price >= ?');
        queryParams.push(filters.price_min);
      }
      
      if (filters.price_max) {
        whereConditions.push('p.price <= ?');
        queryParams.push(filters.price_max);
      }
      
      if (filters.search) {
        whereConditions.push('(p.name LIKE ? OR p.description LIKE ? OR p.sku LIKE ?)');
        const searchTerm = `%${filters.search}%`;
        queryParams.push(searchTerm, searchTerm, searchTerm);
      }
      
      if (filters.in_stock) {
        whereConditions.push('p.quantity > 0');
      }
      
      const whereClause = whereConditions.join(' AND ');
      
      // Sorting
      let orderBy = 'p.created_at DESC';
      if (filters.sort_by) {
        switch (filters.sort_by) {
          case 'price_asc':
            orderBy = 'p.price ASC';
            break;
          case 'price_desc':
            orderBy = 'p.price DESC';
            break;
          case 'name_asc':
            orderBy = 'p.name ASC';
            break;
          case 'name_desc':
            orderBy = 'p.name DESC';
            break;
          case 'newest':
            orderBy = 'p.created_at DESC';
            break;
          case 'oldest':
            orderBy = 'p.created_at ASC';
            break;
          case 'rating':
            orderBy = 'avg_rating DESC';
            break;
        }
      }
      
      const query = `
        SELECT p.*, 
               c.name as category_name,
               b.name as brand_name,
               pi.image_url as primary_image,
               COALESCE(AVG(pr.rating), 0) as avg_rating,
               COUNT(pr.id) as review_count
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        LEFT JOIN product_reviews pr ON p.id = pr.product_id AND pr.is_approved = true
        WHERE ${whereClause}
        GROUP BY p.id
        ORDER BY ${orderBy}
        LIMIT ? OFFSET ?
      `;
      
      queryParams.push(limit, offset);
      
      // Get total count
      const countQuery = `
        SELECT COUNT(DISTINCT p.id) as total 
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE ${whereClause}
      `;
      const countParams = queryParams.slice(0, -2); // Remove limit and offset
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      const [countResult] = await connection.execute(countQuery, countParams);
      
      return {
        products: rows,
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      };
    } catch (error) {
      throw error;
    }
  }

  // Get product images
  async getImages() {
    try {
      const query = 'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order, id';
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Add product image
  async addImage(imageData) {
    try {
      const query = `
        INSERT INTO product_images (product_id, image_url, alt_text, sort_order, is_primary)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      const values = [
        this.id,
        imageData.image_url,
        imageData.alt_text || null,
        imageData.sort_order || 0,
        imageData.is_primary || false
      ];
      
      const connection = db.getMySQL();
      const [result] = await connection.execute(query, values);
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // Get average rating
  async getAverageRating() {
    try {
      const query = `
        SELECT AVG(rating) as avg_rating, COUNT(*) as review_count
        FROM product_reviews 
        WHERE product_id = ? AND is_approved = true
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id]);
      
      return {
        average: parseFloat(rows[0].avg_rating) || 0,
        count: parseInt(rows[0].review_count) || 0
      };
    } catch (error) {
      throw error;
    }
  }

  // Get product reviews
  async getReviews(limit = 10, offset = 0) {
    try {
      const query = `
        SELECT pr.*, u.username, u.first_name, u.last_name
        FROM product_reviews pr
        JOIN users u ON pr.user_id = u.id
        WHERE pr.product_id = ? AND pr.is_approved = true
        ORDER BY pr.created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.id, limit, offset]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Update product
  async update(updateData) {
    try {
      const allowedFields = [
        'name', 'slug', 'description', 'short_description', 'sku', 'barcode',
        'price', 'compare_price', 'cost_price', 'track_quantity', 'quantity',
        'low_stock_threshold', 'weight', 'dimensions_length', 'dimensions_width',
        'dimensions_height', 'category_id', 'brand_id', 'vendor_id', 'is_active',
        'is_featured', 'is_digital', 'requires_shipping', 'meta_title', 'meta_description'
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
        UPDATE products 
        SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;
      
      const connection = db.getMySQL();
      await connection.execute(query, updateValues);
      
      // Refresh product data
      const updatedProduct = await Product.findById(this.id);
      Object.assign(this, updatedProduct);
      
      return this;
    } catch (error) {
      throw error;
    }
  }

  // Update inventory
  async updateInventory(quantityChange, type = 'adjustment', referenceId = null, notes = null, userId = null) {
    try {
      const connection = db.getMySQL();
      
      // Start transaction
      await connection.beginTransaction();
      
      try {
        // Update product quantity
        const newQuantity = this.quantity + quantityChange;
        await connection.execute(
          'UPDATE products SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          [newQuantity, this.id]
        );
        
        // Log inventory change
        await connection.execute(
          `INSERT INTO inventory_logs 
           (product_id, type, quantity_change, quantity_after, reference_id, reference_type, notes, created_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [this.id, type, quantityChange, newQuantity, referenceId, 'product', notes, userId]
        );
        
        await connection.commit();
        
        this.quantity = newQuantity;
        return true;
      } catch (error) {
        await connection.rollback();
        throw error;
      }
    } catch (error) {
      throw error;
    }
  }

  // Check if product is in stock
  isInStock(requestedQuantity = 1) {
    if (!this.track_quantity) {
      return true;
    }
    return this.quantity >= requestedQuantity;
  }

  // Check if product is low stock
  isLowStock() {
    if (!this.track_quantity) {
      return false;
    }
    return this.quantity <= this.low_stock_threshold;
  }

  // Get related products
  async getRelatedProducts(limit = 4) {
    try {
      const query = `
        SELECT p.*, pi.image_url as primary_image,
               COALESCE(AVG(pr.rating), 0) as avg_rating
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        LEFT JOIN product_reviews pr ON p.id = pr.product_id AND pr.is_approved = true
        WHERE p.category_id = ? AND p.id != ? AND p.is_active = true
        GROUP BY p.id
        ORDER BY RAND()
        LIMIT ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [this.category_id, this.id, limit]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get featured products
  static async getFeaturedProducts(limit = 8) {
    try {
      const query = `
        SELECT p.*, pi.image_url as primary_image,
               COALESCE(AVG(pr.rating), 0) as avg_rating,
               COUNT(pr.id) as review_count,
               c.name as category_name,
               b.name as brand_name
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        LEFT JOIN product_reviews pr ON p.id = pr.product_id AND pr.is_approved = true
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.is_featured = true AND p.is_active = true
        GROUP BY p.id
        ORDER BY p.created_at DESC
        LIMIT ?
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, [limit]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get product stats
  static async getStats() {
    try {
      const query = `
        SELECT 
          COUNT(*) as total_products,
          COUNT(CASE WHEN is_active = true THEN 1 END) as active_products,
          COUNT(CASE WHEN is_featured = true THEN 1 END) as featured_products,
          COUNT(CASE WHEN quantity = 0 THEN 1 END) as out_of_stock,
          COUNT(CASE WHEN quantity <= low_stock_threshold THEN 1 END) as low_stock,
          AVG(price) as avg_price,
          MIN(price) as min_price,
          MAX(price) as max_price,
          SUM(quantity) as total_inventory_value
        FROM products
      `;
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query);
      
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Delete product
  async delete() {
    try {
      const connection = db.getMySQL();
      
      // Delete related records
      await connection.execute('DELETE FROM product_images WHERE product_id = ?', [this.id]);
      await connection.execute('DELETE FROM cart_items WHERE product_id = ?', [this.id]);
      await connection.execute('DELETE FROM wishlists WHERE product_id = ?', [this.id]);
      
      // Delete product
      await connection.execute('DELETE FROM products WHERE id = ?', [this.id]);
      
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Search products
  static async search(searchTerm, filters = {}, pagination = {}) {
    try {
      const { page = 1, limit = 20 } = pagination;
      const offset = (page - 1) * limit;
      
      let whereConditions = [
        'p.is_active = true',
        '(p.name LIKE ? OR p.description LIKE ? OR p.short_description LIKE ? OR p.sku LIKE ?)'
      ];
      
      const searchPattern = `%${searchTerm}%`;
      let queryParams = [searchPattern, searchPattern, searchPattern, searchPattern];
      
      // Apply additional filters
      if (filters.category_id) {
        whereConditions.push('p.category_id = ?');
        queryParams.push(filters.category_id);
      }
      
      if (filters.brand_id) {
        whereConditions.push('p.brand_id = ?');
        queryParams.push(filters.brand_id);
      }
      
      if (filters.price_min) {
        whereConditions.push('p.price >= ?');
        queryParams.push(filters.price_min);
      }
      
      if (filters.price_max) {
        whereConditions.push('p.price <= ?');
        queryParams.push(filters.price_max);
      }
      
      const whereClause = whereConditions.join(' AND ');
      
      const query = `
        SELECT p.*, 
               c.name as category_name,
               b.name as brand_name,
               pi.image_url as primary_image,
               COALESCE(AVG(pr.rating), 0) as avg_rating,
               COUNT(pr.id) as review_count,
               MATCH(p.name, p.description) AGAINST(? IN NATURAL LANGUAGE MODE) as relevance
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
        LEFT JOIN product_reviews pr ON p.id = pr.product_id AND pr.is_approved = true
        WHERE ${whereClause}
        GROUP BY p.id
        ORDER BY relevance DESC, p.created_at DESC
        LIMIT ? OFFSET ?
      `;
      
      queryParams.push(searchTerm, limit, offset);
      
      const connection = db.getMySQL();
      const [rows] = await connection.execute(query, queryParams);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Product;