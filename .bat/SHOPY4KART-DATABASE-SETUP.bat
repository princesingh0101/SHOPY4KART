@echo off
title Shopy4Kart Database Setup - Complete Backend Infrastructure
color 0A

echo.
echo ================================================================================================
echo                        🛒 SHOPY4KART - COMPLETE DATABASE SETUP 🛒
echo ================================================================================================
echo.
echo 🎯 Setting up enterprise-grade Node.js backend with MySQL + MongoDB
echo 📊 Primary: MySQL (Users, Products, Orders, Transactions)
echo 📈 Secondary: MongoDB (Analytics, Logs, Content, Real-time Data)
echo.

pause

echo.
echo 📦 STEP 1: Installing Node.js Dependencies...
echo ================================================================================================
cd backend-nodejs
call npm install
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed successfully!

echo.
echo 🗄️ STEP 2: Setting up MySQL Database...
echo ================================================================================================
echo Please ensure MySQL is running on your system
echo Creating database 'shopy4kart'...

mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS shopy4kart; SHOW DATABASES;"
if errorlevel 1 (
    echo ⚠️ MySQL setup failed - please ensure MySQL is running and accessible
    echo You can manually create the database: CREATE DATABASE shopy4kart;
) else (
    echo ✅ MySQL database 'shopy4kart' created successfully!
)

echo.
echo 🍃 STEP 3: Setting up MongoDB...
echo ================================================================================================
echo Please ensure MongoDB is running on your system
echo MongoDB collections will be created automatically

echo.
echo 🔧 STEP 4: Initializing Database Schema and Sample Data...
echo ================================================================================================
call npm run setup
if errorlevel 1 (
    echo ❌ Database setup failed
    pause
    exit /b 1
)

echo.
echo ================================================================================================
echo                               🎉 SETUP COMPLETED SUCCESSFULLY! 🎉
echo ================================================================================================
echo.
echo 📊 DATABASE ARCHITECTURE:
echo    • MySQL (Primary): Users, Products, Orders, Inventory, Transactions
echo    • MongoDB (Secondary): Analytics, User Activity, Search Data, Logs
echo.
echo 🔐 ADMIN ACCESS CREDENTIALS:
echo    • Email: princemadhavdata1@gmail.com
echo    • Password: Admin@123
echo    • Role: Super Admin (Full Access)
echo.
echo 🌐 API ENDPOINTS:
echo    • Server: http://localhost:5000
echo    • Health Check: http://localhost:5000/health
echo    • API Documentation: http://localhost:5000/api/docs
echo    • Admin Dashboard: http://localhost:5000/api/v1/admin/dashboard
echo.
echo 📦 SAMPLE DATA INCLUDED:
echo    • 5 Product Categories (Electronics, Clothing, Books, etc.)
echo    • 5 Popular Brands (Apple, Samsung, Nike, Sony, Adidas)
echo    • 5 Featured Products with inventory
echo    • Admin user account ready for use
echo.
echo 🚀 NEXT STEPS:
echo    1. Start the backend server: npm run dev
echo    2. Test API endpoints at http://localhost:5000/api/docs
echo    3. Login to admin panel with the credentials above
echo    4. Start your frontend application
echo.

echo.
echo Press 1 to START BACKEND SERVER now
echo Press 2 to EXIT and start manually later
set /p choice="Enter your choice (1 or 2): "

if "%choice%"=="1" (
    echo.
    echo 🚀 Starting Shopy4Kart Backend Server...
    echo ================================================================================================
    call npm run dev
) else (
    echo.
    echo 📝 To start the server later, run: npm run dev
    echo 💻 Backend is ready at: backend-nodejs directory
    echo.
)

echo.
echo ================================================================================================
echo                           Thank you for using Shopy4Kart! 🛒✨
echo ================================================================================================
pause