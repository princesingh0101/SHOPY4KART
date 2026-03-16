#!/usr/bin/env node

require('dotenv').config();
const db = require('../config/database');
const User = require('../models/mysql/User');

async function setupDatabase() {
  console.log('🚀 Starting database setup for Shopy4Kart...\n');

  try {
    // Initialize databases
    console.log('📡 Connecting to databases...');
    await db.initializeDatabases();
    console.log('✅ Database connections established\n');

    // Create admin user
    console.log('👤 Creating admin user...');
    await createAdminUser();
    console.log('✅ Admin user created\n');

    // Seed sample data
    console.log('📦 Seeding sample data...');
    await seedSampleData();
    console.log('✅ Sample data seeded\n');

    console.log('🎉 Database setup completed successfully!');
    console.log(`
📋 Setup Summary:
   • MySQL tables created
   • MongoDB collections initialized
   • Admin user created: ${process.env.ADMIN_EMAIL}
   • Sample data loaded

🔐 Admin Login:
   • Email: ${process.env.ADMIN_EMAIL}
   • Password: ${process.env.SUPER_ADMIN_PASSWORD}
   • Role: Super Admin

🌐 Next Steps:
   1. Start the server: npm run dev
   2. Visit: http://localhost:5000/api/docs
   3. Login to admin panel with above credentials
    `);

  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  } finally {
    await db.closeConnections();
    process.exit(0);
  }
}

async function createAdminUser() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'princemadhavdata1@gmail.com';
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD || 'Admin@123';

    // Check if admin user already exists
    const existingAdmin = await User.findByEmail(adminEmail);
    if (existingAdmin) {
      console.log(`   Admin user ${adminEmail} already exists`);
      return;
    }

    // Create admin user
    const adminData = {
      username: 'admin',
      email: adminEmail,
      password: adminPassword,
      first_name: 'Prince',
      last_name: 'Kumar',
      role: 'super_admin',
      is_verified: true,
      is_active: true
    };

    await User.create(adminData);
    console.log(`   Admin user created: ${adminEmail}`);

  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      console.log('   Admin user already exists');
    } else {
      throw error;
    }
  }
}

async function seedSampleData() {
  try {
    const connection = db.getMySQL();

    // Seed categories
    console.log('   📁 Creating categories...');
    const categories = [
      { name: 'Electronics', slug: 'electronics', description: 'Electronic devices and gadgets' },
      { name: 'Clothing', slug: 'clothing', description: 'Fashion and apparel' },
      { name: 'Books', slug: 'books', description: 'Books and literature' },
      { name: 'Home & Garden', slug: 'home-garden', description: 'Home improvement and garden supplies' },
      { name: 'Sports', slug: 'sports', description: 'Sports equipment and accessories' }
    ];

    for (const category of categories) {
      try {
        await connection.execute(
          'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
          [category.name, category.slug, category.description]
        );
      } catch (error) {
        if (error.code !== 'ER_DUP_ENTRY') throw error;
      }
    }

    // Seed brands
    console.log('   🏷️ Creating brands...');
    const brands = [
      { name: 'Apple', slug: 'apple' },
      { name: 'Samsung', slug: 'samsung' },
      { name: 'Nike', slug: 'nike' },
      { name: 'Adidas', slug: 'adidas' },
      { name: 'Sony', slug: 'sony' }
    ];

    for (const brand of brands) {
      try {
        await connection.execute(
          'INSERT INTO brands (name, slug) VALUES (?, ?)',
          [brand.name, brand.slug]
        );
      } catch (error) {
        if (error.code !== 'ER_DUP_ENTRY') throw error;
      }
    }

    // Seed sample products
    console.log('   📦 Creating sample products...');
    const products = [
      {
        name: 'iPhone 15 Pro',
        slug: 'iphone-15-pro',
        description: 'Latest iPhone with advanced features',
        short_description: 'Premium smartphone with cutting-edge technology',
        sku: 'APL-IPH15P-128',
        price: 134900.00,
        compare_price: 139900.00,
        quantity: 50,
        category_id: 1,
        brand_id: 1,
        is_featured: true
      },
      {
        name: 'Samsung Galaxy S24',
        slug: 'samsung-galaxy-s24',
        description: 'Flagship Android smartphone',
        short_description: 'High-performance Android device',
        sku: 'SAM-GAL24-256',
        price: 79999.00,
        compare_price: 84999.00,
        quantity: 30,
        category_id: 1,
        brand_id: 2,
        is_featured: true
      },
      {
        name: 'Nike Air Max 270',
        slug: 'nike-air-max-270',
        description: 'Comfortable running shoes',
        short_description: 'Premium athletic footwear',
        sku: 'NIK-AM270-42',
        price: 12995.00,
        quantity: 100,
        category_id: 2,
        brand_id: 3,
        is_featured: false
      },
      {
        name: 'Sony WH-1000XM5',
        slug: 'sony-wh-1000xm5',
        description: 'Wireless noise-canceling headphones',
        short_description: 'Premium audio experience',
        sku: 'SON-WH1000XM5',
        price: 29990.00,
        compare_price: 32990.00,
        quantity: 25,
        category_id: 1,
        brand_id: 5,
        is_featured: true
      },
      {
        name: 'Adidas Ultraboost 22',
        slug: 'adidas-ultraboost-22',
        description: 'High-performance running shoes',
        short_description: 'Energy return running shoes',
        sku: 'ADI-UB22-43',
        price: 16999.00,
        quantity: 75,
        category_id: 2,
        brand_id: 4,
        is_featured: false
      }
    ];

    for (const product of products) {
      try {
        await connection.execute(`
          INSERT INTO products 
          (name, slug, description, short_description, sku, price, compare_price, quantity, 
           category_id, brand_id, is_featured, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          product.name, product.slug, product.description, product.short_description,
          product.sku, product.price, product.compare_price, product.quantity,
          product.category_id, product.brand_id, product.is_featured, true
        ]);
      } catch (error) {
        if (error.code !== 'ER_DUP_ENTRY') throw error;
      }
    }

    // Create sample product images
    console.log('   🖼️ Adding product images...');
    const [productRows] = await connection.execute('SELECT id FROM products LIMIT 5');
    
    for (const product of productRows) {
      try {
        await connection.execute(`
          INSERT INTO product_images (product_id, image_url, alt_text, is_primary)
          VALUES (?, ?, ?, ?)
        `, [
          product.id,
          `/static/images/products/product-${product.id}-1.jpg`,
          `Product ${product.id} image`,
          true
        ]);
      } catch (error) {
        if (error.code !== 'ER_DUP_ENTRY') throw error;
      }
    }

    console.log('   ✅ Sample data created successfully');

  } catch (error) {
    console.error('   ❌ Error seeding sample data:', error);
    throw error;
  }
}

// Run setup if called directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase, createAdminUser, seedSampleData };