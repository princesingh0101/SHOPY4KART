#!/usr/bin/env python3
"""
Demo script for Shopy4Kart - Test all features
"""
import subprocess
import time
import webbrowser
import sys
import os

def start_backend():
    """Start the Flask backend server"""
    print("🔧 Starting Backend Server...")
    backend_dir = os.path.join(os.getcwd(), 'backend')
    
    try:
        # Start Flask server in background
        process = subprocess.Popen([
            sys.executable, 'app.py'
        ], cwd=backend_dir, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        time.sleep(3)  # Give it time to start
        
        # Check if it's still running
        if process.poll() is None:
            print("✅ Backend server started successfully!")
            return process
        else:
            stdout, stderr = process.communicate()
            print(f"❌ Backend failed to start: {stderr.decode()}")
            return None
    except Exception as e:
        print(f"❌ Error starting backend: {e}")
        return None

def start_frontend():
    """Start the Next.js frontend server"""
    print("\n🎨 Starting Frontend Server...")
    frontend_dir = os.path.join(os.getcwd(), 'frontend')
    
    try:
        # Start Next.js dev server in background
        process = subprocess.Popen([
            'npm', 'run', 'dev'
        ], cwd=frontend_dir, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        time.sleep(5)  # Give it time to start
        
        # Check if it's still running
        if process.poll() is None:
            print("✅ Frontend server started successfully!")
            return process
        else:
            stdout, stderr = process.communicate()
            print(f"❌ Frontend failed to start: {stderr.decode()}")
            return None
    except Exception as e:
        print(f"❌ Error starting frontend: {e}")
        return None

def open_demo_pages():
    """Open demo pages in browser"""
    print("\n🌐 Opening Demo Pages...")
    
    pages = [
        ("🏠 Homepage", "http://localhost:3000"),
        ("📡 Backend API", "http://localhost:5000"),
        ("🛒 Initialize Sample Data", "http://localhost:5000/api/init-data")
    ]
    
    for name, url in pages:
        print(f"Opening {name}: {url}")
        try:
            webbrowser.open(url)
            time.sleep(2)
        except Exception as e:
            print(f"❌ Could not open {url}: {e}")

def demo_features():
    """Display demo features guide"""
    print("\n" + "="*60)
    print("🎉 SHOPY4KART DEMO GUIDE")
    print("="*60)
    
    print("\n🏠 HOMEPAGE FEATURES:")
    print("   ✅ Animated hero section with floating cards")
    print("   ✅ Category grid with hover effects")
    print("   ✅ Featured products with AI-generated images")
    print("   ✅ Delivery features showcase")
    print("   ✅ Product carousel with navigation")
    print("   ✅ Newsletter signup with benefits")
    
    print("\n🎨 UI/UX FEATURES:")
    print("   ✅ Dark/Light mode toggle (top right)")
    print("   ✅ Responsive design (try different screen sizes)")
    print("   ✅ Smooth animations (Framer Motion)")
    print("   ✅ Modern gradient backgrounds")
    print("   ✅ Professional navigation bar")
    
    print("\n🔐 AUTHENTICATION:")
    print("   ✅ Register new account: /auth/register")
    print("   ✅ Login page: /auth/login")
    print("   ✅ Form validation and error handling")
    print("   ✅ JWT token-based authentication")
    
    print("\n🛒 SHOPPING FEATURES:")
    print("   ✅ Add products to cart")
    print("   ✅ Real-time cart updates")
    print("   ✅ Cart counter in navigation")
    print("   ✅ Product search functionality")
    print("   ✅ Category browsing")
    
    print("\n📡 BACKEND FEATURES:")
    print("   ✅ RESTful API endpoints")
    print("   ✅ AI-generated product images")
    print("   ✅ MongoDB data storage simulation")
    print("   ✅ Sample data initialization")
    print("   ✅ Order and cart management")
    
    print("\n🚀 TEST SCENARIOS:")
    print("   1. Browse homepage and explore animations")
    print("   2. Toggle dark/light mode")
    print("   3. Register a new account")
    print("   4. Login with your account")
    print("   5. Add products to cart")
    print("   6. Search for products")
    print("   7. Test mobile responsiveness")
    print("   8. Try category navigation")
    
    print("\n💡 PRO TIPS:")
    print("   • Initialize sample data first for best experience")
    print("   • Use developer tools to inspect animations")
    print("   • Test on mobile device or DevTools mobile view")
    print("   • Check browser console for any errors")

def main():
    print("🚀 SHOPY4KART DEMO LAUNCHER")
    print("="*50)
    
    # Display demo guide first
    demo_features()
    
    # Ask user if they want to start servers
    response = input("\n🤔 Would you like to start the servers now? (y/n): ").lower()
    
    if response == 'y' or response == 'yes':
        backend_process = start_backend()
        
        if backend_process:
            frontend_process = start_frontend()
            
            if frontend_process:
                print("\n🎉 Both servers started successfully!")
                time.sleep(2)
                open_demo_pages()
                
                print("\n" + "="*60)
                print("🎯 SERVERS ARE RUNNING!")
                print("="*60)
                print("📱 Frontend: http://localhost:3000")
                print("📡 Backend:  http://localhost:5000")
                print("\n⚠️  Keep this terminal open to keep servers running")
                print("🛑 Press Ctrl+C to stop servers when done")
                
                try:
                    # Keep script running
                    while True:
                        time.sleep(1)
                except KeyboardInterrupt:
                    print("\n\n🛑 Stopping servers...")
                    backend_process.terminate()
                    frontend_process.terminate()
                    print("✅ Servers stopped. Thank you for testing Shopy4Kart!")
            else:
                print("❌ Could not start frontend. Please start manually:")
                print("   cd frontend && npm run dev")
        else:
            print("❌ Could not start backend. Please start manually:")
            print("   cd backend && python app.py")
    else:
        print("\n📋 Manual start instructions:")
        print("Backend:  cd backend && python app.py")
        print("Frontend: cd frontend && npm run dev")
        print("Then visit: http://localhost:3000")

if __name__ == "__main__":
    main()