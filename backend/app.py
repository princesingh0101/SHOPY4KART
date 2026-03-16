from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import pymongo
import os
from datetime import datetime, timedelta
import uuid
from bson import ObjectId
import json
import requests
from PIL import Image, ImageDraw, ImageFont
import io
import base64
import random

# Initialize Flask app
app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-super-secret-jwt-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
app.config['UPLOAD_FOLDER'] = 'static/images/products'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Initialize extensions
jwt = JWTManager(app)
CORS(app)

# MongoDB connection
try:
    client = pymongo.MongoClient("mongodb://localhost:27017/")
    db = client["shopy4kart"]
    users_collection = db["users"]
    products_collection = db["products"]
    orders_collection = db["orders"]
    reviews_collection = db["reviews"]
    cart_collection = db["cart"]
    print("MongoDB connected successfully!")
except Exception as e:
    print(f"MongoDB connection error: {e}")

# Create upload directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Helper function to convert ObjectId to string
def serialize_doc(doc):
    if doc:
        doc['_id'] = str(doc['_id'])
    return doc

def serialize_docs(docs):
    return [serialize_doc(doc) for doc in docs]

# AI Image Generation Function
def generate_product_image(product_name, category):
    """Generate a simple placeholder image for products"""
    try:
        # Create a 300x300 image with a gradient background
        width, height = 300, 300
        img = Image.new('RGB', (width, height), color='white')
        draw = ImageDraw.Draw(img)
        
        # Create gradient background based on category
        category_colors = {
            'Electronics': ['#4F46E5', '#7C3AED'],
            'Fashion': ['#EC4899', '#F59E0B'],
            'Groceries': ['#10B981', '#059669'],
            'Books': ['#F59E0B', '#EF4444'],
            'Home': ['#8B5CF6', '#A855F7'],
            'Sports': ['#06B6D4', '#0891B2']
        }
        
        colors = category_colors.get(category, ['#6B7280', '#374151'])
        
        # Create gradient
        for y in range(height):
            ratio = y / height
            r1, g1, b1 = tuple(int(colors[0][i:i+2], 16) for i in (1, 3, 5))
            r2, g2, b2 = tuple(int(colors[1][i:i+2], 16) for i in (1, 3, 5))
            
            r = int(r1 + (r2 - r1) * ratio)
            g = int(g1 + (g2 - g1) * ratio)
            b = int(b1 + (b2 - b1) * ratio)
            
            draw.line([(0, y), (width, y)], fill=(r, g, b))
        
        # Add product name text
        try:
            font = ImageFont.truetype("arial.ttf", 20)
        except:
            font = ImageFont.load_default()
        
        # Calculate text position
        text_bbox = draw.textbbox((0, 0), product_name, font=font)
        text_width = text_bbox[2] - text_bbox[0]
        text_height = text_bbox[3] - text_bbox[1]
        text_x = (width - text_width) // 2
        text_y = (height - text_height) // 2
        
        # Add text shadow
        draw.text((text_x + 2, text_y + 2), product_name, font=font, fill='black')
        draw.text((text_x, text_y), product_name, font=font, fill='white')
        
        # Save image
        filename = f"{uuid.uuid4().hex}.png"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        img.save(filepath, 'PNG')
        
        return f"/static/images/products/{filename}"
    except Exception as e:
        print(f"Image generation error: {e}")
        return "/static/images/placeholder.png"

# Routes

@app.route('/')
def home():
    return jsonify({"message": "Welcome to Shopy4Kart API", "status": "running"})

# User Authentication Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['username', 'email', 'password']
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"{field} is required"}), 400
        
        # Check if user already exists
        existing_user = users_collection.find_one({
            "$or": [{"email": data['email']}, {"username": data['username']}]
        })
        
        if existing_user:
            return jsonify({"error": "User already exists"}), 409
        
        # Hash password and create user
        hashed_password = generate_password_hash(data['password'])
        
        user = {
            "username": data['username'],
            "email": data['email'],
            "password": hashed_password,
            "address": data.get('address', ''),
            "phone": data.get('phone', ''),
            "created_at": datetime.utcnow(),
            "orders": [],
            "wishlist": []
        }
        
        result = users_collection.insert_one(user)
        
        # Create access token
        access_token = create_access_token(identity=str(result.inserted_id))
        
        return jsonify({
            "success": True,
            "message": "User registered successfully",
            "access_token": access_token,
            "user": {
                "id": str(result.inserted_id),
                "username": user['username'],
                "email": user['email']
            }
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        if not data.get('email') or not data.get('password'):
            return jsonify({"error": "Email and password are required"}), 400
        
        # Find user
        user = users_collection.find_one({"email": data['email']})
        
        if not user or not check_password_hash(user['password'], data['password']):
            return jsonify({"error": "Invalid credentials"}), 401
        
        # Create access token
        access_token = create_access_token(identity=str(user['_id']))
        
        return jsonify({
            "success": True,
            "message": "Login successful",
            "access_token": access_token,
            "user": {
                "id": str(user['_id']),
                "username": user['username'],
                "email": user['email']
            }
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/auth/me', methods=['GET'])
@jwt_required()
def get_current_user():
    try:
        current_user_id = get_jwt_identity()
        user = users_collection.find_one({"_id": ObjectId(current_user_id)})
        
        if not user:
            return jsonify({"error": "User not found"}), 404
        
        return jsonify({
            "success": True,
            "user": {
                "id": str(user['_id']),
                "username": user['username'],
                "email": user['email'],
                "address": user.get('address', ''),
                "phone": user.get('phone', '')
            }
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/auth/logout', methods=['POST'])
@jwt_required()
def logout():
    try:
        return jsonify({"success": True, "message": "Logged out successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Product Routes
@app.route('/api/products', methods=['GET'])
def get_products():
    try:
        # Get query parameters
        category = request.args.get('category')
        search = request.args.get('search')
        min_price = request.args.get('min_price', type=float)
        max_price = request.args.get('max_price', type=float)
        sort_by = request.args.get('sort_by', 'created_at')
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 12, type=int)
        
        # Build query
        query = {}
        
        if category:
            query['category'] = category
        
        if search:
            query['$or'] = [
                {"title": {"$regex": search, "$options": "i"}},
                {"description": {"$regex": search, "$options": "i"}}
            ]
        
        if min_price is not None or max_price is not None:
            query['price'] = {}
            if min_price is not None:
                query['price']['$gte'] = min_price
            if max_price is not None:
                query['price']['$lte'] = max_price
        
        # Calculate skip value for pagination
        skip = (page - 1) * per_page
        
        # Get products with pagination
        products = list(products_collection.find(query)
                       .sort(sort_by, -1)
                       .skip(skip)
                       .limit(per_page))
        
        # Get total count for pagination
        total = products_collection.count_documents(query)
        
        return jsonify({
            "products": serialize_docs(products),
            "total": total,
            "page": page,
            "per_page": per_page,
            "total_pages": (total + per_page - 1) // per_page
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/products/<product_id>', methods=['GET'])
def get_product(product_id):
    try:
        product = products_collection.find_one({"_id": ObjectId(product_id)})
        if not product:
            return jsonify({"error": "Product not found"}), 404
        
        return jsonify({"product": serialize_doc(product)}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/products', methods=['POST'])
@jwt_required()
def create_product():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['title', 'description', 'category', 'price', 'stock']
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"{field} is required"}), 400
        
        # Generate product image
        image_url = generate_product_image(data['title'], data['category'])
        
        product = {
            "title": data['title'],
            "description": data['description'],
            "category": data['category'],
            "price": float(data['price']),
            "original_price": float(data.get('original_price', data['price'])),
            "stock": int(data['stock']),
            "image_url": image_url,
            "rating": 4.0 + random.random(),  # Random rating between 4.0-5.0
            "reviews_count": random.randint(10, 500),
            "discount_percentage": data.get('discount_percentage', 0),
            "is_featured": data.get('is_featured', False),
            "tags": data.get('tags', []),
            "specifications": data.get('specifications', {}),
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        result = products_collection.insert_one(product)
        product['_id'] = str(result.inserted_id)
        
        return jsonify({
            "message": "Product created successfully",
            "product": product
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/categories', methods=['GET'])
def get_categories():
    try:
        # Get distinct categories from products
        categories = products_collection.distinct("category")
        
        # Get category counts
        category_data = []
        for category in categories:
            count = products_collection.count_documents({"category": category})
            category_data.append({
                "name": category,
                "count": count
            })
        
        return jsonify({"categories": category_data}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/cart/remove/<product_id>', methods=['DELETE'])
@jwt_required()
def remove_from_cart(product_id):
    try:
        user_id = get_jwt_identity()
        cart = cart_collection.find_one({"user_id": user_id})
        
        if not cart:
            return jsonify({"error": "Cart not found"}), 404
        
        # Remove item from cart
        cart['items'] = [item for item in cart['items'] if item['product_id'] != product_id]
        
        # Recalculate total
        cart['total'] = sum(item['quantity'] * item['price'] for item in cart['items'])
        cart['updated_at'] = datetime.utcnow()
        
        # Update cart in database
        cart_collection.replace_one({"user_id": user_id}, cart)
        
        return jsonify({
            "message": "Item removed from cart",
            "cart": serialize_doc(cart)
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/cart/update/<product_id>', methods=['PUT'])
@jwt_required()
def update_cart_item(product_id):
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        quantity = data.get('quantity', 1)
        
        if quantity < 0:
            return jsonify({"error": "Quantity cannot be negative"}), 400
        
        cart = cart_collection.find_one({"user_id": user_id})
        if not cart:
            return jsonify({"error": "Cart not found"}), 404
        
        # Find and update item
        item_found = False
        for item in cart['items']:
            if item['product_id'] == product_id:
                if quantity == 0:
                    cart['items'].remove(item)
                else:
                    item['quantity'] = quantity
                item_found = True
                break
        
        if not item_found:
            return jsonify({"error": "Item not found in cart"}), 404
        
        # Recalculate total
        cart['total'] = sum(item['quantity'] * item['price'] for item in cart['items'])
        cart['updated_at'] = datetime.utcnow()
        
        # Update cart in database
        cart_collection.replace_one({"user_id": user_id}, cart)
        
        return jsonify({
            "message": "Cart updated",
            "cart": serialize_doc(cart)
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/cart/clear', methods=['DELETE'])
@jwt_required()
def clear_cart():
    try:
        user_id = get_jwt_identity()
        cart_collection.delete_one({"user_id": user_id})
        
        return jsonify({"message": "Cart cleared"}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Cart Routes
@app.route('/api/cart', methods=['GET'])
@jwt_required()
def get_cart():
    try:
        user_id = get_jwt_identity()
        cart = cart_collection.find_one({"user_id": user_id})
        
        if not cart:
            return jsonify({"cart": {"items": [], "total": 0}}), 200
        
        # Populate product details
        for item in cart['items']:
            product = products_collection.find_one({"_id": ObjectId(item['product_id'])})
            if product:
                item['product'] = serialize_doc(product)
        
        return jsonify({"cart": serialize_doc(cart)}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/cart/add', methods=['POST'])
@jwt_required()
def add_to_cart():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        product_id = data.get('product_id')
        quantity = data.get('quantity', 1)
        
        if not product_id:
            return jsonify({"error": "Product ID is required"}), 400
        
        # Check if product exists
        product = products_collection.find_one({"_id": ObjectId(product_id)})
        if not product:
            return jsonify({"error": "Product not found"}), 404
        
        # Check stock
        if quantity > product['stock']:
            return jsonify({"error": "Insufficient stock"}), 400
        
        # Find or create cart
        cart = cart_collection.find_one({"user_id": user_id})
        
        if not cart:
            cart = {
                "user_id": user_id,
                "items": [],
                "total": 0,
                "updated_at": datetime.utcnow()
            }
        
        # Check if item already exists in cart
        existing_item = None
        for item in cart['items']:
            if item['product_id'] == product_id:
                existing_item = item
                break
        
        if existing_item:
            existing_item['quantity'] += quantity
        else:
            cart['items'].append({
                "product_id": product_id,
                "quantity": quantity,
                "price": product['price']
            })
        
        # Calculate total
        cart['total'] = sum(item['quantity'] * item['price'] for item in cart['items'])
        cart['updated_at'] = datetime.utcnow()
        
        # Update cart in database
        cart_collection.replace_one({"user_id": user_id}, cart, upsert=True)
        
        return jsonify({
            "message": "Item added to cart",
            "cart": serialize_doc(cart)
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Order Routes
@app.route('/api/orders', methods=['POST'])
@jwt_required()
def create_order():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        # Get user's cart
        cart = cart_collection.find_one({"user_id": user_id})
        if not cart or not cart['items']:
            return jsonify({"error": "Cart is empty"}), 400
        
        # Create order
        order = {
            "user_id": user_id,
            "items": cart['items'],
            "total": cart['total'],
            "shipping_address": data.get('shipping_address', ''),
            "payment_method": data.get('payment_method', 'card'),
            "status": "processing",
            "delivery_eta": datetime.utcnow() + timedelta(minutes=10),  # 10-minute delivery
            "created_at": datetime.utcnow(),
            "order_id": f"SPY{random.randint(100000, 999999)}"
        }
        
        result = orders_collection.insert_one(order)
        
        # Clear cart
        cart_collection.delete_one({"user_id": user_id})
        
        # Update product stock
        for item in order['items']:
            products_collection.update_one(
                {"_id": ObjectId(item['product_id'])},
                {"$inc": {"stock": -item['quantity']}}
            )
        
        order['_id'] = str(result.inserted_id)
        
        return jsonify({
            "message": "Order created successfully",
            "order": order
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/orders', methods=['GET'])
@jwt_required()
def get_orders():
    try:
        user_id = get_jwt_identity()
        orders = list(orders_collection.find({"user_id": user_id}).sort("created_at", -1))
        
        return jsonify({"orders": serialize_docs(orders)}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Serve static files
@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory('static', filename)

# Initialize sample data
@app.route('/api/init-data', methods=['POST'])
def init_sample_data():
    try:
        # Sample categories and products with Indian pricing
        sample_products = [
            {
                "title": "iPhone 15 Pro Max 256GB",
                "description": "Latest Apple iPhone with advanced camera system, titanium design, and Action Button. Made in India.",
                "category": "Electronics",
                "price": 134900,
                "original_price": 159900,
                "stock": 50,
                "discount_percentage": 16,
                "is_featured": True,
                "tags": ["smartphone", "apple", "5g", "camera", "premium"]
            },
            {
                "title": "MacBook Air M3 13-inch",
                "description": "Ultra-fast laptop with M3 chip, 16GB RAM, 512GB SSD and all-day battery life",
                "category": "Electronics",
                "price": 114900,
                "original_price": 134900,
                "stock": 30,
                "discount_percentage": 15,
                "is_featured": True,
                "tags": ["laptop", "apple", "m3", "ultrabook", "student"]
            },
            {
                "title": "Samsung Galaxy S24 Ultra",
                "description": "AI-powered smartphone with S Pen, 200MP camera, and titanium frame",
                "category": "Electronics",
                "price": 129999,
                "original_price": 149999,
                "stock": 40,
                "discount_percentage": 13,
                "is_featured": True,
                "tags": ["smartphone", "samsung", "ai", "s-pen", "camera"]
            },
            {
                "title": "Nike Air Max 270 React",
                "description": "Comfortable running shoes with maximum air cushioning and React foam technology",
                "category": "Fashion",
                "price": 12995,
                "original_price": 16995,
                "stock": 100,
                "discount_percentage": 24,
                "tags": ["shoes", "nike", "running", "sports", "comfort"]
            },
            {
                "title": "Adidas Ultraboost 22",
                "description": "Premium running shoes with Boost cushioning and Primeknit upper",
                "category": "Fashion",
                "price": 17999,
                "original_price": 19999,
                "stock": 80,
                "discount_percentage": 10,
                "tags": ["shoes", "adidas", "running", "boost", "premium"]
            },
            {
                "title": "Organic Quinoa 2kg Pack",
                "description": "Premium organic quinoa from Himachal Pradesh, high in protein and nutrients",
                "category": "Groceries",
                "price": 899,
                "original_price": 1199,
                "stock": 200,
                "discount_percentage": 25,
                "tags": ["organic", "healthy", "protein", "quinoa", "himalayan"]
            },
            {
                "title": "Basmati Rice 5kg Premium",
                "description": "Aged basmati rice from Punjab fields, extra long grain and aromatic",
                "category": "Groceries",
                "price": 599,
                "original_price": 799,
                "stock": 150,
                "discount_percentage": 25,
                "tags": ["rice", "basmati", "premium", "organic", "punjab"]
            },
            {
                "title": "The Psychology of Money (Hindi)",
                "description": "Timeless lessons on wealth, greed, and happiness - Hindi edition by Morgan Housel",
                "category": "Books",
                "price": 299,
                "original_price": 399,
                "stock": 75,
                "discount_percentage": 25,
                "tags": ["finance", "psychology", "wealth", "bestseller", "hindi"]
            },
            {
                "title": "Rich Dad Poor Dad (Hindi)",
                "description": "Financial literacy classic by Robert Kiyosaki - Hindi translation",
                "category": "Books",
                "price": 199,
                "original_price": 299,
                "stock": 100,
                "discount_percentage": 33,
                "tags": ["finance", "investment", "money", "bestseller", "hindi"]
            },
            {
                "title": "Smart WiFi Security Camera 4K",
                "description": "4K Ultra HD WiFi security camera with night vision, AI detection, and mobile app",
                "category": "Home",
                "price": 4999,
                "original_price": 7999,
                "stock": 60,
                "discount_percentage": 37,
                "tags": ["security", "smart", "wifi", "camera", "4k", "ai"]
            },
            {
                "title": "Bluetooth Gaming Headset",
                "description": "Wireless gaming headset with 7.1 surround sound and RGB lighting",
                "category": "Electronics",
                "price": 2999,
                "original_price": 4999,
                "stock": 90,
                "discount_percentage": 40,
                "tags": ["gaming", "headset", "wireless", "rgb", "surround"]
            },
            {
                "title": "Fitness Tracker Pro",
                "description": "Advanced fitness tracker with heart rate monitor, GPS, and 7-day battery",
                "category": "Sports",
                "price": 3499,
                "original_price": 4999,
                "stock": 70,
                "discount_percentage": 30,
                "tags": ["fitness", "tracker", "health", "gps", "waterproof"]
            }
        ]
        
        # Clear existing products
        products_collection.delete_many({})
        
        # Insert sample products
        for product_data in sample_products:
            # Generate image for each product
            image_url = generate_product_image(product_data['title'], product_data['category'])
            
            product = {
                **product_data,
                "image_url": image_url,
                "rating": round(4.0 + random.random(), 1),
                "reviews_count": random.randint(10, 500),
                "specifications": {},
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
            
            products_collection.insert_one(product)
        
        return jsonify({"message": "Sample data initialized successfully"}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)