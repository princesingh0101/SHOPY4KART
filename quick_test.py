#!/usr/bin/env python3
"""
Quick test to verify Flask app setup
"""
import sys
import os

# Add the current directory to Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

try:
    from backend.app import app
    print("✅ Flask app imported successfully!")
    
    # Test app creation
    with app.test_client() as client:
        response = client.get('/')
        print(f"✅ App route test: Status {response.status_code}")
        print(f"📄 Response: {response.get_json()}")
        
    print("\n🎯 Testing sample data initialization...")
    with app.test_client() as client:
        response = client.post('/api/init-data')
        print(f"✅ Sample data init: Status {response.status_code}")
        if response.status_code == 200:
            print("📦 Sample products created successfully!")
            
    print("\n🛍️  Testing products endpoint...")
    with app.test_client() as client:
        response = client.get('/api/products')
        if response.status_code == 200:
            data = response.get_json()
            print(f"✅ Products endpoint: {len(data.get('products', []))} products found")
        else:
            print(f"❌ Products endpoint failed: {response.status_code}")
            
except ImportError as e:
    print(f"❌ Import error: {e}")
    print("Make sure all dependencies are installed:")
    print("cd backend && pip install -r requirements.txt")
except Exception as e:
    print(f"❌ Error: {e}")

print("\n🚀 Quick test completed!")