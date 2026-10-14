@echo off
color 0A
title INSTANT FIX - Shopy4Kart
cls

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █               🔧 INSTANT FIX SCRIPT 🔧                  █
echo █                                                          █
echo █         Problem: Black screen ya API message            █
echo █         Solution: Sab kuch properly install karenge     █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

echo [🎯] Current Directory: %CD%
echo.

echo [🛑] Step 1: Stopping all running processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
echo [✅] Done

echo.
echo [🧹] Step 2: Cleaning cache...
if exist "frontend\.next" (
    rmdir /s /q "frontend\.next"
    echo [✅] Cleared Next.js cache
)

echo.
echo [📦] Step 3: Installing main dependencies...
npm install concurrently cross-env
if %errorlevel% neq 0 (
    echo [❌] Main dependencies failed
    pause
    exit /b 1
)
echo [✅] Main dependencies installed

echo.
echo [⚛️] Step 4: Setting up Frontend properly...
cd frontend

echo [📦] Installing Next.js and React...
npm install next@latest react@latest react-dom@latest
if %errorlevel% neq 0 (
    echo [❌] Next.js installation failed
    pause
    exit /b 1
)

echo [📦] Installing all frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo [❌] Frontend dependencies failed
    pause
    exit /b 1
)

echo [✅] Frontend setup complete!
cd ..

echo.
echo [🐍] Step 5: Setting up Backend...
cd backend

if not exist "venv" (
    echo [📦] Creating Python virtual environment...
    python -m venv venv
)

call venv\Scripts\activate
echo [📦] Installing backend dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [❌] Backend setup failed
    pause
    exit /b 1
)

echo [✅] Backend setup complete!
cd ..

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                  🚀 LAUNCHING SERVERS 🚀                    ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🐍] Starting Backend in new window...
start "Shopy4Kart Backend - API Server" cmd /k "cd /d %CD%\backend && venv\Scripts\activate && echo [Backend Started] && python app.py"

echo [⏳] Waiting 5 seconds for backend...
timeout /t 5 /nobreak >nul

echo [⚛️] Starting Frontend in new window...
start "Shopy4Kart Frontend - Main Website" cmd /k "cd /d %CD%\frontend && echo [Frontend Starting] && npm run dev"

echo [⏳] Waiting 10 seconds for frontend compilation...
timeout /t 10 /nobreak >nul

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                      ✅ ALL DONE! ✅                         ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🎯] IMPORTANT - Open these URLs:
echo.
echo [🌐] MAIN WEBSITE: http://localhost:3000  👈👈👈 YE WALA!
echo [📡] Backend API: http://localhost:5000   (sirf API, don't open)
echo.

echo [🚀] Auto-opening main website...
timeout /t 3 /nobreak >nul
start "" "http://localhost:3000"

echo.
echo [💡] Troubleshooting:
echo   • Agar abhi bhi black screen: 30 seconds wait karo
echo   • Agar "next is not recognized": npm install fir se run karo
echo   • Agar port 3000 busy: check localhost:3001
echo   • Sample data ke liye: http://localhost:5000/api/init-data visit karo
echo.

echo [✨] Enjoy your Shopy4Kart platform!
echo [🛑] Keep this window open. Close karne se servers band ho jayenge.
echo.
pause