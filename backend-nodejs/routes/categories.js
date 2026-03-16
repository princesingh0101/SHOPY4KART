const express = require('express');
const db = require('../config/database');

const router = express.Router();

// GET /api/categories - Get all categories
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT c.*, 
             COUNT(p.id) as product_count,
             GROUP_CONCAT(
               CASE 
                 WHEN sc.id IS NOT NULL 
                 THEN JSON_OBJECT('id', sc.id, 'name', sc.name, 'slug', sc.slug)
               END
             ) as subcategories
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.is_active = true
      LEFT JOIN categories sc ON c.id = sc.parent_id AND sc.is_active = true
      WHERE c.is_active = true AND c.parent_id IS NULL
      GROUP BY c.id
      ORDER BY c.sort_order, c.name
    `;

    const connection = db.getMySQL();
    const [rows] = await connection.execute(query);

    // Parse subcategories JSON
    const categories = rows.map(category => ({
      ...category,
      subcategories: category.subcategories ? 
        JSON.parse(`[${category.subcategories}]`).filter(sc => sc.id) : []
    }));

    res.json({
      success: true,
      data: categories
    });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/categories/:id - Get category by ID
router.get('/:id', async (req, res) => {
  try {
    const categoryId = parseInt(req.params.id);
    
    if (!categoryId || categoryId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid category ID'
      });
    }

    const query = `
      SELECT c.*, 
             COUNT(p.id) as product_count,
             parent.name as parent_name
      FROM categories c
      LEFT JOIN categories parent ON c.parent_id = parent.id
      LEFT JOIN products p ON c.id = p.category_id AND p.is_active = true
      WHERE c.id = ? AND c.is_active = true
      GROUP BY c.id
    `;

    const connection = db.getMySQL();
    const [rows] = await connection.execute(query, [categoryId]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }

    // Get subcategories
    const subcategoriesQuery = `
      SELECT id, name, slug, description, image
      FROM categories 
      WHERE parent_id = ? AND is_active = true
      ORDER BY sort_order, name
    `;

    const [subcategories] = await connection.execute(subcategoriesQuery, [categoryId]);

    res.json({
      success: true,
      data: {
        ...rows[0],
        subcategories
      }
    });

  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;