@echo off
title Shopy4Kart - Complete Setup
color 0A

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║        🛒 SHOPY4KART - COMPLETE SETUP SCRIPT 🛒             ║
echo ║                                                              ║
echo ║     Better than Flipkart • Faster than Amazon               ║
echo ║     Zero Ads • Genuine Products • 10-Min Delivery           ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [📍] Current Directory: %CD%
echo.

REM Check Node.js
echo [🔍] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [❌] Node.js not found! Please install Node.js first.
    echo [💡] Download from: https://nodejs.org
    pause
    exit /b 1
)

REM Check Python
echo [🔍] Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [❌] Python not found! Please install Python 3.8+ first.
    echo [💡] Download from: https://python.org
    pause
    exit /b 1
)

echo [✅] Node.js and Python are installed!
echo.

REM Install main dependencies
echo [📦] Installing main project dependencies...
npm install concurrently cross-env
echo.

REM Setup Backend
echo [🐍] Setting up Python Backend...
cd backend

if not exist "venv" (
    echo [📦] Creating Python virtual environment...
    python -m venv venv
)

echo [🔄] Activating virtual environment...
call venv\Scripts\activate

echo [📦] Installing Python packages...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo [❌] Backend setup failed!
    pause
    exit /b 1
)

cd ..

REM Setup Frontend
echo.
echo [⚛️] Setting up React Frontend...
cd frontend

echo [📦] Installing React packages...
npm install

if %errorlevel% neq 0 (
    echo [❌] Frontend setup failed!
    pause
    exit /b 1
)

cd ..

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    🎉 SETUP COMPLETE! 🎉                    ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🚀] Starting Shopy4Kart servers...
echo.
echo [📡] Backend API will run on: http://localhost:5000
echo [🌐] Frontend App will run on: http://localhost:3000
echo.
echo [💡] Initialize sample data by visiting:
echo     http://localhost:5000/api/init-data
echo.

REM Start servers
echo [▶️] Launching both servers...
npm run dev

echo.
echo [🛑] Servers stopped. Press any key to exit...
pause > nul