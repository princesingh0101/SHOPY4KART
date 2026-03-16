#!/usr/bin/env python3
"""
Test script to verify Shopy4Kart setup
"""
import sys
import subprocess
import requests
import time

def test_backend():
    """Test if backend is running"""
    try:
        response = requests.get('http://localhost:5000', timeout=5)
        if response.status_code == 200:
            print("✅ Backend is running successfully!")
            return True
        else:
            print("❌ Backend returned status code:", response.status_code)
            return False
    except requests.exceptions.RequestException as e:
        print("❌ Backend is not accessible:", str(e))
        return False

def test_frontend():
    """Test if frontend is accessible"""
    try:
        response = requests.get('http://localhost:3000', timeout=5)
        print("✅ Frontend is accessible!")
        return True
    except requests.exceptions.RequestException as e:
        print("❌ Frontend is not accessible:", str(e))
        return False

def initialize_sample_data():
    """Initialize sample data"""
    try:
        response = requests.post('http://localhost:5000/api/init-data', timeout=10)
        if response.status_code == 200:
            print("✅ Sample data initialized successfully!")
            return True
        else:
            print("❌ Failed to initialize sample data:", response.status_code)
            return False
    except requests.exceptions.RequestException as e:
        print("❌ Failed to initialize sample data:", str(e))
        return False

def main():
    print("🚀 Testing Shopy4Kart Setup...")
    print("=" * 50)
    
    # Test backend
    print("\n📡 Testing Backend...")
    if test_backend():
        print("🎯 Initializing sample data...")
        initialize_sample_data()
    
    # Test frontend
    print("\n🖥️  Testing Frontend...")
    test_frontend()
    
    print("\n" + "=" * 50)
    print("🎉 Setup test completed!")
    print("\n📋 Next Steps:")
    print("   1. Open http://localhost:3000 in your browser")
    print("   2. Browse products and test features")
    print("   3. Create an account and test shopping")
    print("   4. Check the cart and checkout flow")

if __name__ == "__main__":
    main()