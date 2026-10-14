@echo off
color 0C
title SHOPY4KART - FIX & START
cls

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █            🚨 SHOPY4KART QUICK FIX 🚨                   █
echo █                                                          █
echo █     Black Screen Problem? Wrong URL Problem?            █
echo █              Let's Fix It Now!                          █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

echo [🔍] Diagnosing issue...
echo.

REM Kill any existing processes
echo [🛑] Stopping any running servers...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo [🧹] Cleaning up...
if exist "frontend\.next" rmdir /s /q "frontend\.next" >nul 2>&1
if exist "frontend\node_modules\.cache" rmdir /s /q "frontend\node_modules\.cache" >nul 2>&1

echo [📦] Quick dependency check...
cd frontend
if not exist "node_modules" (
    echo [⚠️] Frontend dependencies missing. Installing...
    npm install
    if %errorlevel% neq 0 (
        echo [❌] Frontend setup failed!
        pause
        exit /b 1
    )
)
cd ..

cd backend
if not exist "venv" (
    echo [⚠️] Backend environment missing. Creating...
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo [❌] Backend setup failed!
        pause
        exit /b 1
    )
) else (
    call venv\Scripts\activate
    echo [✅] Backend environment ready
)
cd ..

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                     🚀 STARTING SERVERS 🚀                  ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🐍] Starting Backend (Flask API)...
start "Shopy4Kart Backend" cmd /k "cd backend && venv\Scripts\activate && python app.py"

echo [⏳] Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

echo [⚛️] Starting Frontend (Next.js)...
start "Shopy4Kart Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    ✅ SERVERS STARTING ✅                    ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [📡] Backend API: http://localhost:5000
echo [🌐] Frontend App: http://localhost:3000  👈 YE WALA OPEN KARNA HAI
echo.
echo [🎯] IMPORTANT: Don't open backend URL (port 5000)
echo [✨] Main website: http://localhost:3000
echo.

timeout /t 3 /nobreak >nul

echo [🌍] Opening main website automatically...
start "" "http://localhost:3000"

echo.
echo [💡] If still showing black screen:
echo     1. Wait 30 seconds for Next.js to compile
echo     2. Refresh the page (F5)
echo     3. Check if port 3000 is free
echo     4. Try http://localhost:3001 if 3000 is busy
echo.

echo [📊] Initialize sample data:
echo     Visit: http://localhost:5000/api/init-data
echo.

echo [✅] Setup complete! Enjoy your Shopy4Kart platform!
echo [🛑] Keep this window open. Close to stop servers.
pause